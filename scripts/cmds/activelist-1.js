module.exports = {
	config: {
		name: "activelist",
		aliases: ["alist", "actlist", "aclist"],
		version: "2.0.0",
		author: "ST-AI × Arafat",
		countDown: 5,
		role: 1,
		description: {
			en: "Advanced Active/Inactive member management system with pagination, force-add, clean and auto-kick support.",
			vi: "Hệ thống quản lý thành viên Active/Inactive nâng cao với phân trang, force-add, clean và auto-kick."
		},
		category: "box chat",
		guide: {
			en: "   {pn} / {pn} 1 / {pn} 2 ... → Full list with page number"
				+ "\n   {pn} member / {pn} member 1 → Only Active members"
				+ "\n   {pn} not / {pn} not 1 → Only Inactive members"
				+ "\n   {pn} clean → Reset all message counts (clear Active/Inactive data)"
				+ "\n   {pn} all → Show all available commands"
				+ "\n\nRelated commands:"
				+ "\n   activeadd @mention → Force add mentioned members to Active list"
				+ "\n   activenot kick → Kick up to 10 Inactive members (skip admins)"
				+ "\n   activenot kick 1Day/2Day/3Day → Auto-kick schedule (optional)",
			vi: "   {pn} / {pn} 1 / {pn} 2 ... → Danh sách đầy đủ theo trang"
				+ "\n   {pn} member / {pn} member 1 → Chỉ thành viên Active"
				+ "\n   {pn} not / {pn} not 1 → Chỉ thành viên Inactive"
				+ "\n   {pn} clean → Xóa toàn bộ dữ liệu đếm tin nhắn"
				+ "\n   {pn} all → Xem tất cả lệnh"
		}
	},

	langs: {
		en: {
			header: "📊 𝗔𝗰𝘁𝗶𝘃𝗲 𝗟𝗶𝘀𝘁 • Group Members\n━━━━━━━━━━━━━━━━━━━━",
			activeTitle: "\n✅ 𝗔𝗰𝘁𝗶𝘃𝗲 𝗠𝗲𝗺𝗯𝗲𝗿𝘀 (%1):\n",
			inactiveTitle: "\n❌ 𝗜𝗻𝗮𝗰𝘁𝗶𝘃𝗲 𝗠𝗲𝗺𝗯𝗲𝗿𝘀 (%1):\n",
			activeItem: "%1. %2\n    └ UID: %3 | Msgs: %4",
			inactiveItem: "%1. %2\n    └ UID: %3",
			noActive: "No active members found.",
			noInactive: "No inactive members found. Everyone has messaged!",
			footer: "\n━━━━━━━━━━━━━━━━━━━━\n📌 Active = sent at least 1 message\n📌 Inactive = never sent any message\n📌 Data is permanently saved",
			pageInfo: "\n📄 Page [%1/%2]  •  Use: {pn} %3 %4",
			invalidPage: "❌ Invalid page number. Total pages: %1",
			cleanSuccess: "✅ All Active/Inactive data has been cleared for this group.\nMessage counts reset to 0. Members list is empty now.",
			cleanConfirm: "⚠️ 𝗖𝗼𝗻𝗳𝗶𝗿𝗺 𝗖𝗹𝗲𝗮𝗻\n\nThis will RESET all message counts of every member in this group.\nActive & Inactive lists will become empty.\n\nReact with any emoji to confirm.",
			helpAll: "📖 𝗔𝗰𝘁𝗶𝘃𝗲𝗟𝗶𝘀𝘁 𝗖𝗼𝗺𝗺𝗮𝗻𝗱𝘀\n━━━━━━━━━━━━━━━━━━━━\n\n🔹 {pn}\n🔹 {pn} 1 / 2 / 3 ...\n   → Full Active + Inactive list (paginated)\n\n🔹 {pn} member\n🔹 {pn} member 1 / 2 ...\n   → Only Active members list\n\n🔹 {pn} not\n🔹 {pn} not 1 / 2 ...\n   → Only Inactive members list\n\n🔹 {pn} clean\n   → Reset all message counts (clear lists)\n\n🔹 {pn} all\n   → Show this help\n\n━━━━━━━━━━━━━━━━━━━━\n📌 Related Commands:\n\n🔹 activeadd @user1 @user2 ...\n   → Force add mentioned users to Active list\n\n🔹 activenot kick\n   → Kick up to 10 Inactive members (skips admins)\n\n🔹 activenot kick 1Day / 2Day / 3Day\n   → Schedule auto-kick of Inactive members\n   (Optional feature)",
			needAdmin: "⚠️ Bot needs to be group admin.",
			onlyAdmin: "❌ Only group admins can use this."
		},
		vi: {
			header: "📊 𝗔𝗰𝘁𝗶𝘃𝗲 𝗟𝗶𝘀𝘁 • Thành viên nhóm\n━━━━━━━━━━━━━━━━━━━━",
			activeTitle: "\n✅ 𝗧𝗵𝗮̀𝗻𝗵 𝘃𝗶𝗲̂𝗻 𝗔𝗰𝘁𝗶𝘃𝗲 (%1):\n",
			inactiveTitle: "\n❌ 𝗧𝗵𝗮̀𝗻𝗵 𝘃𝗶𝗲̂𝗻 𝗜𝗻𝗮𝗰𝘁𝗶𝘃𝗲 (%1):\n",
			activeItem: "%1. %2\n    └ UID: %3 | Tin nhắn: %4",
			inactiveItem: "%1. %2\n    └ UID: %3",
			noActive: "Không có thành viên active.",
			noInactive: "Không có thành viên inactive.",
			footer: "\n━━━━━━━━━━━━━━━━━━━━\n📌 Active = đã gửi ≥1 tin nhắn\n📌 Inactive = chưa gửi tin nhắn nào\n📌 Dữ liệu được lưu vĩnh viễn",
			pageInfo: "\n📄 Trang [%1/%2]  •  Dùng: {pn} %3 %4",
			invalidPage: "❌ Số trang không hợp lệ. Tổng trang: %1",
			cleanSuccess: "✅ Đã xóa toàn bộ dữ liệu Active/Inactive của nhóm này.\nSố tin nhắn đã reset về 0.",
			cleanConfirm: "⚠️ 𝗫𝗮́𝗰 𝗻𝗵𝗮̣̂𝗻 𝗖𝗹𝗲𝗮𝗻\n\nThao tác này sẽ RESET toàn bộ số tin nhắn của mọi thành viên.\nDanh sách Active & Inactive sẽ trống.\n\nThả cảm xúc để xác nhận.",
			helpAll: "📖 𝗟𝗲̣̂𝗻𝗵 𝗔𝗰𝘁𝗶𝘃𝗲𝗟𝗶𝘀𝘁\n━━━━━━━━━━━━━━━━━━━━\n\n🔹 {pn}\n🔹 {pn} 1 / 2 / 3 ...\n   → Danh sách đầy đủ (phân trang)\n\n🔹 {pn} member\n🔹 {pn} member 1 / 2 ...\n   → Chỉ Active\n\n🔹 {pn} not\n🔹 {pn} not 1 / 2 ...\n   → Chỉ Inactive\n\n🔹 {pn} clean\n   → Reset toàn bộ dữ liệu\n\n🔹 {pn} all\n   → Xem hướng dẫn này",
			needAdmin: "⚠️ Bot cần quyền admin nhóm.",
			onlyAdmin: "❌ Chỉ admin nhóm mới dùng được."
		}
	},

	onStart: async function ({ api, args, threadsData, usersData, message, event, commandName, getLang, role }) {
		const { threadID, senderID } = event;
		const prefix = global.utils.getPrefix(threadID);

		// Parse arguments
		let mode = "all"; // all | active | inactive
		let page = 1;

		const first = (args[0] || "").toLowerCase();
		const second = args[1];

		if (first === "all" || first === "help" || first === "cmd") {
			return message.reply(getLang("helpAll").replace(/{pn}/g, prefix + "activelist"));
		}

		if (first === "clean" || first === "reset" || first === "clear") {
			if (role < 1) return message.reply(getLang("onlyAdmin"));
			return message.reply(getLang("cleanConfirm"), (err, info) => {
				if (err) return;
				global.GoatBot.onReaction.set(info.messageID, {
					commandName,
					messageID: info.messageID,
					author: senderID,
					action: "clean",
					threadID
				});
			});
		}

		if (first === "member" || first === "active" || first === "act") {
			mode = "active";
			page = parseInt(second) || 1;
		} else if (first === "not" || first === "inactive" || first === "inact") {
			mode = "inactive";
			page = parseInt(second) || 1;
		} else if (!isNaN(first) && first !== "") {
			// activelist 1 / activelist 2
			mode = "all";
			page = parseInt(first) || 1;
		} else {
			mode = "all";
			page = 1;
		}

		// ===== Build lists =====
		let threadInfo;
		try {
			threadInfo = await api.getThreadInfo(threadID);
		} catch (e) {
			return message.reply("❌ Failed to get group info.");
		}

		const participantIDs = threadInfo.participantIDs || [];
		const adminIDs = (threadInfo.adminIDs || []).map(a => String(a.id || a));
		const botID = String(api.getCurrentUserID());

		const threadData = await threadsData.get(threadID);
		const members = threadData.members || [];

		const activeList = [];
		const inactiveList = [];

		for (const uid of participantIDs) {
			const uidStr = String(uid);
			if (uidStr === botID) continue;

			const memberData = members.find(m => String(m.userID) === uidStr);
			const count = memberData ? (memberData.count || 0) : 0;
			let name = memberData?.name;

			if (!name || /️{5,}/.test(name)) {
				try {
					name = await usersData.getName(uid);
				} catch {
					name = `User ${uid}`;
				}
			}

			const entry = {
				userID: uidStr,
				name: name || `User ${uid}`,
				count,
				isAdmin: adminIDs.includes(uidStr)
			};

			if (count > 0) activeList.push(entry);
			else inactiveList.push(entry);
		}

		activeList.sort((a, b) => b.count - a.count);
		inactiveList.sort((a, b) => a.name.localeCompare(b.name));

		// ===== Build message by mode =====
		const PER_PAGE = 20;
		let listToShow = [];
		let titleKey = "";
		let itemKey = "";
		let emptyKey = "";
		let modeLabel = "";

		if (mode === "active") {
			listToShow = activeList;
			titleKey = "activeTitle";
			itemKey = "activeItem";
			emptyKey = "noActive";
			modeLabel = "member";
		} else if (mode === "inactive") {
			listToShow = inactiveList;
			titleKey = "inactiveTitle";
			itemKey = "inactiveItem";
			emptyKey = "noInactive";
			modeLabel = "not";
		} else {
			// Full list - we show both but paginate combined for simplicity
			// Better UX: show Active first page(s) then Inactive
			return await sendFullList({
				message, getLang, activeList, inactiveList,
				page, PER_PAGE, prefix, commandName, senderID
			});
		}

		// Single mode pagination
		const totalPages = Math.max(1, Math.ceil(listToShow.length / PER_PAGE));
		if (page < 1 || page > totalPages) {
			return message.reply(getLang("invalidPage", totalPages));
		}

		const start = (page - 1) * PER_PAGE;
		const pageItems = listToShow.slice(start, start + PER_PAGE);

		let msg = getLang("header");
		msg += getLang(titleKey, listToShow.length);

		if (pageItems.length === 0) {
			msg += getLang(emptyKey) + "\n";
		} else {
			pageItems.forEach((item, i) => {
				const num = start + i + 1;
				const adminTag = item.isAdmin ? " 👑" : "";
				if (mode === "active") {
					msg += getLang(itemKey, num, item.name + adminTag, item.userID, item.count) + "\n";
				} else {
					msg += getLang(itemKey, num, item.name + adminTag, item.userID) + "\n";
				}
			});
		}

		msg += getLang("pageInfo", page, totalPages, modeLabel, page < totalPages ? (page + 1) : page)
			.replace("{pn}", prefix + "activelist");
		msg += getLang("footer");

		return message.reply(msg);
	},

	onReaction: async function ({ api, event, Reaction, message, threadsData, getLang }) {
		const { userID } = event;
		const { author, action, threadID, messageID } = Reaction;
		if (userID != author) return;

		global.GoatBot.onReaction.delete(messageID);

		if (action === "clean") {
			const threadData = await threadsData.get(threadID);
			const members = threadData.members || [];

			// Reset all counts to 0
			for (const m of members) {
				m.count = 0;
			}
			await threadsData.set(threadID, members, "members");

			return message.reply(getLang("cleanSuccess"));
		}
	}
};

// ─── Full list (Active + Inactive) with smart pagination ───
async function sendFullList({ message, getLang, activeList, inactiveList, page, PER_PAGE, prefix, commandName, senderID }) {
	// We treat the combined view as: first all Active pages, then Inactive pages
	const activePages = Math.ceil(activeList.length / PER_PAGE) || 0;
	const inactivePages = Math.ceil(inactiveList.length / PER_PAGE) || 0;
	const totalPages = Math.max(1, activePages + inactivePages);

	if (page < 1 || page > totalPages) {
		return message.reply(getLang("invalidPage", totalPages));
	}

	let msg = getLang("header");
	let modeLabel = "";

	if (page <= activePages) {
		// Showing Active page
		const localPage = page;
		const start = (localPage - 1) * PER_PAGE;
		const pageItems = activeList.slice(start, start + PER_PAGE);

		msg += getLang("activeTitle", activeList.length);
		if (pageItems.length === 0) {
			msg += getLang("noActive") + "\n";
		} else {
			pageItems.forEach((item, i) => {
				const num = start + i + 1;
				const adminTag = item.isAdmin ? " 👑" : "";
				msg += getLang("activeItem", num, item.name + adminTag, item.userID, item.count) + "\n";
			});
		}
		modeLabel = "";
	} else {
		// Showing Inactive page
		const localPage = page - activePages;
		const start = (localPage - 1) * PER_PAGE;
		const pageItems = inactiveList.slice(start, start + PER_PAGE);

		msg += getLang("inactiveTitle", inactiveList.length);
		if (pageItems.length === 0) {
			msg += getLang("noInactive") + "\n";
		} else {
			pageItems.forEach((item, i) => {
				const num = start + i + 1;
				const adminTag = item.isAdmin ? " 👑" : "";
				msg += getLang("inactiveItem", num, item.name + adminTag, item.userID) + "\n";
			});
		}
		modeLabel = "";
	}

	// Summary line
	msg += `\n📈 Summary: ✅ ${activeList.length} Active  |  ❌ ${inactiveList.length} Inactive\n`;
	msg += getLang("pageInfo", page, totalPages, "", page < totalPages ? (page + 1) : page)
		.replace("{pn}", prefix + "activelist")
		.replace("  ", " ");
	msg += getLang("footer");

	return message.reply(msg);
}
