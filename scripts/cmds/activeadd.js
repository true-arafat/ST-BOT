module.exports = {
	config: {
		name: "activeadd",
		aliases: ["addactive", "forceactive", "acadd"],
		version: "1.0.0",
		author: "ST-AI × Arafat",
		countDown: 3,
		role: 1,
		description: {
			en: "Force add mentioned members (or replied user) into the Active list by giving them message count.",
			vi: "Ép thêm thành viên được tag (hoặc reply) vào danh sách Active."
		},
		category: "box chat",
		guide: {
			en: "   {pn} @user1 @user2 ... → Add mentioned users to Active list"
				+ "\n   {pn} (reply a message) → Add the replied user to Active list"
				+ "\n   {pn} <uid> → Add by UID",
			vi: "   {pn} @user1 @user2 ... → Thêm người được tag vào Active"
				+ "\n   {pn} (reply) → Thêm người được reply"
				+ "\n   {pn} <uid> → Thêm bằng UID"
		}
	},

	langs: {
		en: {
			needTarget: "⚠️ Please mention users, reply to a message, or provide UID(s).\nExample: activeadd @user1 @user2",
			success: "✅ Successfully added %1 member(s) to Active list:\n%2",
			alreadyActive: "ℹ️ These members were already Active (count increased):\n%1",
			addedItem: "• %1 (UID: %2) → Msgs set to %3",
			noOne: "❌ No valid members found to add.",
			onlyAdmin: "❌ Only group admins can use this command."
		},
		vi: {
			needTarget: "⚠️ Vui lòng tag người dùng, reply tin nhắn hoặc nhập UID.\nVí dụ: activeadd @user1 @user2",
			success: "✅ Đã thêm %1 thành viên vào Active list:\n%2",
			alreadyActive: "ℹ️ Các thành viên này vốn đã Active (đã tăng count):\n%1",
			addedItem: "• %1 (UID: %2) → Số tin nhắn: %3",
			noOne: "❌ Không tìm thấy thành viên hợp lệ để thêm.",
			onlyAdmin: "❌ Chỉ admin nhóm mới dùng được lệnh này."
		}
	},

	onStart: async function ({ api, args, threadsData, usersData, message, event, getLang, role }) {
		const { threadID, senderID, mentions, messageReply } = event;

		if (role < 1) return message.reply(getLang("onlyAdmin"));

		// Collect target UIDs
		let targetIDs = [];

		// From mentions
		if (mentions && Object.keys(mentions).length > 0) {
			targetIDs = Object.keys(mentions);
		}

		// From reply
		if (messageReply && messageReply.senderID) {
			targetIDs.push(String(messageReply.senderID));
		}

		// From args (UIDs)
		for (const arg of args) {
			if (/^\d{10,20}$/.test(arg)) {
				targetIDs.push(arg);
			}
		}

		// Unique
		targetIDs = [...new Set(targetIDs.map(String))];

		if (targetIDs.length === 0) {
			return message.reply(getLang("needTarget"));
		}

		const botID = String(api.getCurrentUserID());
		targetIDs = targetIDs.filter(id => id !== botID);

		if (targetIDs.length === 0) {
			return message.reply(getLang("noOne"));
		}

		const threadData = await threadsData.get(threadID);
		let members = threadData.members || [];

		const addedLines = [];
		const alreadyLines = [];

		for (const uid of targetIDs) {
			let name;
			try {
				name = await usersData.getName(uid);
			} catch {
				name = `User ${uid}`;
			}

			let member = members.find(m => String(m.userID) === uid);

			if (!member) {
				member = {
					userID: uid,
					name: name,
					nickname: null,
					inGroup: true,
					count: 1
				};
				members.push(member);
				addedLines.push(getLang("addedItem", name, uid, 1));
			} else {
				const oldCount = member.count || 0;
				// Force at least 1 so they become Active
				if (oldCount < 1) {
					member.count = 1;
					member.name = name || member.name;
					addedLines.push(getLang("addedItem", name, uid, 1));
				} else {
					// Already active → just bump by 1 to mark the action
					member.count = oldCount + 1;
					member.name = name || member.name;
					alreadyLines.push(getLang("addedItem", name, uid, member.count));
				}
			}
		}

		await threadsData.set(threadID, members, "members");

		let msg = "";
		if (addedLines.length > 0) {
			msg += getLang("success", addedLines.length, addedLines.join("\n"));
		}
		if (alreadyLines.length > 0) {
			if (msg) msg += "\n\n";
			msg += getLang("alreadyActive", alreadyLines.join("\n"));
		}
		if (!msg) msg = getLang("noOne");

		return message.reply(msg);
	}
};
