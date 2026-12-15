module.exports = {
	config: {
		name: "activenot",
		aliases: ["aclistnot", "inactivenot", "notactive"],
		version: "1.1.0",
		author: "ST-AI × Arafat",
		countDown: 5,
		role: 1,
		description: {
			en: "Kick Inactive members (never messaged). Supports single batch, full cleanup (all), and optional timed auto-kick.",
			vi: "Kick thành viên Inactive. Hỗ trợ kick từng đợt, kick all, và hẹn giờ auto-kick."
		},
		category: "box chat",
		guide: {
			en: "   {pn} kick → Kick up to 10 Inactive members (skips admins)"
				+ "\n   {pn} kick all → Remove ALL Inactive members one by one until list is empty"
				+ "\n   {pn} kick 1Day / 2Day / 3Day → Schedule auto-kick"
				+ "\n   {pn} kick cancel → Cancel pending schedule"
				+ "\n   {pn} kick status → Check schedule status",
			vi: "   {pn} kick → Kick tối đa 10 thành viên Inactive"
				+ "\n   {pn} kick all → Xóa TẤT CẢ thành viên Inactive cho đến hết"
				+ "\n   {pn} kick 1Day / 2Day / 3Day → Hẹn giờ auto-kick"
				+ "\n   {pn} kick cancel → Hủy lịch"
				+ "\n   {pn} kick status → Xem lịch"
		}
	},

	langs: {
		en: {
			needAdminBot: "⚠️ Bot must be a group admin to kick members.",
			onlyAdmin: "❌ Only group admins can use this command.",
			confirmKick: "⚠️ 𝗖𝗼𝗻𝗳𝗶𝗿𝗺 𝗞𝗶𝗰𝗸\n\nAbout to remove up to 10 Inactive members.\n• Admins will be skipped\n• Bot will never kick itself\n\nReact with any emoji to confirm.",
			confirmKickAll: "⚠️ 𝗖𝗼𝗻𝗳𝗶𝗿𝗺 𝗞𝗶𝗰𝗸 𝗔𝗟𝗟\n\n📊 Total Inactive members found: %1\n\nBot will remove ALL of them one by one until the list is empty.\n• Admins will be completely skipped\n• This may take some time\n\nReact with any emoji to confirm.",
			killing: "🔄 Removing inactive members... Please wait.",
			killingAll: "🔄 Starting full cleanup...\n📊 Total Inactive: %1\n⏳ Removing one by one. Please wait...",
			progress: "🔄 Progress: %1/%2 removed...\nLast: %3",
			killSuccess: "✅ Successfully removed %1 inactive member(s):\n%2",
			killAllSuccess: "✅ 𝗞𝗶𝗰𝗸 𝗔𝗹𝗹 𝗖𝗼𝗺𝗽𝗹𝗲𝘁𝗲𝗱\n\n📊 Total Inactive found: %1\n✅ Successfully removed: %2\n❌ Failed: %3\n\n%4",
			killPartial: "✅ Removed: %1\n❌ Failed: %2\n\nFailed:\n%3",
			noInactive: "✅ No inactive members to remove (or only admins left).",
			invalidTime: "❌ Invalid time. Use: 1Day / 2Day / 3Day\nExample: activenot kick 1Day",
			scheduleSet: "✅ Auto-kick scheduled!\n\n⏰ Inactive members will be kicked after: %1\n📅 Scheduled at: %2\n\nUse: activenot kick cancel — to cancel",
			scheduleCancel: "✅ Auto-kick schedule has been cancelled.",
			noSchedule: "ℹ️ No auto-kick schedule is currently set for this group.",
			scheduleStatus: "📅 Auto-kick Schedule Status\n━━━━━━━━━━━━━━━━━━━━\n⏰ Duration: %1\n📅 Set at: %2\n⏳ Will execute around: %3\n\nUse: activenot kick cancel — to cancel",
			alreadyScheduled: "⚠️ A schedule already exists.\nCancel it first with: activenot kick cancel",
			usage: "📖 𝗮𝗰𝘁𝗶𝘃𝗲𝗻𝗼𝘁 𝗸𝗶𝗰𝗸 𝗖𝗼𝗺𝗺𝗮𝗻𝗱𝘀\n━━━━━━━━━━━━━━━━━━━━\n• activenot kick\n  → Kick max 10 Inactive members\n\n• activenot kick all\n  → Remove ALL Inactive members\n\n• activenot kick 1Day / 2Day / 3Day\n  → Schedule auto-kick\n\n• activenot kick cancel\n  → Cancel schedule\n\n• activenot kick status\n  → Check schedule"
		},
		vi: {
			needAdminBot: "⚠️ Bot cần quyền admin nhóm để kick.",
			onlyAdmin: "❌ Chỉ admin nhóm mới dùng được.",
			confirmKick: "⚠️ 𝗫𝗮́𝗰 𝗻𝗵𝗮̣̂𝗻 𝗞𝗶𝗰𝗸\n\nSẽ xóa tối đa 10 thành viên Inactive.\n• Admin sẽ được bỏ qua\n\nThả cảm xúc để xác nhận.",
			confirmKickAll: "⚠️ 𝗫𝗮́𝗰 𝗻𝗵𝗮̣̂𝗻 𝗞𝗶𝗰𝗸 𝗔𝗟𝗟\n\n📊 Tổng thành viên Inactive: %1\n\nBot sẽ xóa TẤT CẢ từng người một đến hết danh sách.\n• Admin sẽ được bỏ qua hoàn toàn\n• Có thể mất một chút thời gian\n\nThả cảm xúc để xác nhận.",
			killing: "🔄 Đang xóa thành viên inactive...",
			killingAll: "🔄 Bắt đầu dọn toàn bộ...\n📊 Tổng Inactive: %1\n⏳ Đang xóa từng người. Vui lòng chờ...",
			progress: "🔄 Tiến độ: %1/%2 đã xóa...\nGần nhất: %3",
			killSuccess: "✅ Đã xóa %1 thành viên inactive:\n%2",
			killAllSuccess: "✅ 𝗞𝗶𝗰𝗸 𝗔𝗹𝗹 𝗛𝗼𝗮̀𝗻 𝗧𝗮̂́𝘁\n\n📊 Tổng Inactive: %1\n✅ Đã xóa thành công: %2\n❌ Thất bại: %3\n\n%4",
			killPartial: "✅ Đã xóa: %1\n❌ Thất bại: %2\n\nLỗi:\n%3",
			noInactive: "✅ Không còn thành viên inactive nào để xóa.",
			invalidTime: "❌ Thời gian không hợp lệ. Dùng: 1Day / 2Day / 3Day",
			scheduleSet: "✅ Đã hẹn giờ auto-kick!\n\n⏰ Sau: %1\n📅 Lúc: %2\n\nHủy bằng: activenot kick cancel",
			scheduleCancel: "✅ Đã hủy lịch auto-kick.",
			noSchedule: "ℹ️ Hiện không có lịch auto-kick nào.",
			scheduleStatus: "📅 Trạng thái lịch Auto-kick\n━━━━━━━━━━━━━━━━━━━━\n⏰ Thời gian: %1\n📅 Đặt lúc: %2\n⏳ Dự kiến chạy: %3",
			alreadyScheduled: "⚠️ Đã có lịch rồi. Hãy hủy trước: activenot kick cancel",
			usage: "📖 𝗟𝗲̣̂𝗻𝗵 𝗮𝗰𝘁𝗶𝘃𝗲𝗻𝗼𝘁 𝗸𝗶𝗰𝗸\n━━━━━━━━━━━━━━━━━━━━\n• activenot kick\n  → Kick tối đa 10 người\n\n• activenot kick all\n  → Xóa TẤT CẢ Inactive\n\n• activenot kick 1Day / 2Day / 3Day\n  → Hẹn giờ\n\n• activenot kick cancel\n  → Hủy lịch\n\n• activenot kick status\n  → Xem lịch"
		}
	},

	onStart: async function ({ api, args, threadsData, usersData, message, event, commandName, getLang, role }) {
		const { threadID, senderID } = event;

		if (role < 1) return message.reply(getLang("onlyAdmin"));

		const sub = (args[0] || "").toLowerCase();
		if (sub !== "kick") {
			return message.reply(getLang("usage"));
		}

		const option = (args[1] || "").toLowerCase();

		// ===== STATUS =====
		if (option === "status") {
			const data = await threadsData.get(threadID, "data.activenotSchedule", null);
			if (!data) return message.reply(getLang("noSchedule"));
			const execTime = new Date(data.setAt + data.ms).toLocaleString();
			return message.reply(getLang("scheduleStatus", data.label, new Date(data.setAt).toLocaleString(), execTime));
		}

		// ===== CANCEL =====
		if (option === "cancel") {
			await threadsData.set(threadID, null, "data.activenotSchedule");
			if (global.activenotTimeouts && global.activenotTimeouts[threadID]) {
				clearTimeout(global.activenotTimeouts[threadID]);
				delete global.activenotTimeouts[threadID];
			}
			return message.reply(getLang("scheduleCancel"));
		}

		// ===== SCHEDULE (1Day / 2Day / 3Day) =====
		if (option === "1day" || option === "2day" || option === "3day") {
			const days = parseInt(option);
			const ms = days * 24 * 60 * 60 * 1000;
			const label = `${days} Day${days > 1 ? "s" : ""}`;

			const existing = await threadsData.get(threadID, "data.activenotSchedule", null);
			if (existing) return message.reply(getLang("alreadyScheduled"));

			const setAt = Date.now();
			await threadsData.set(threadID, {
				setAt,
				ms,
				label,
				author: senderID
			}, "data.activenotSchedule");

			if (!global.activenotTimeouts) global.activenotTimeouts = {};
			if (global.activenotTimeouts[threadID]) clearTimeout(global.activenotTimeouts[threadID]);

			global.activenotTimeouts[threadID] = setTimeout(async () => {
				try {
					await executeKick(api, threadID, threadsData, usersData, 10);
					await threadsData.set(threadID, null, "data.activenotSchedule");
				} catch (e) {
					console.error("activenot auto-kick error:", e);
				}
			}, ms);

			return message.reply(getLang("scheduleSet", label, new Date(setAt).toLocaleString()));
		}

		// ===== KICK ALL =====
		if (option === "all") {
			let threadInfo;
			try {
				threadInfo = await api.getThreadInfo(threadID);
			} catch {
				return message.reply("❌ Cannot get group info.");
			}

			const adminIDs = (threadInfo.adminIDs || []).map(a => String(a.id || a));
			const botID = String(api.getCurrentUserID());

			if (!adminIDs.includes(botID)) {
				return message.reply(getLang("needAdminBot"));
			}

			// Count inactive first
			const inactiveList = await getInactiveMembers(api, threadID, threadsData, usersData);
			const count = inactiveList.length;

			if (count === 0) {
				return message.reply(getLang("noInactive"));
			}

			return message.reply(getLang("confirmKickAll", count), (err, info) => {
				if (err) return;
				global.GoatBot.onReaction.set(info.messageID, {
					commandName,
					messageID: info.messageID,
					author: senderID,
					action: "kickAll",
					threadID,
					totalCount: count
				});
			});
		}

		// ===== IMMEDIATE KICK (max 10) =====
		if (option && option !== "") {
			return message.reply(getLang("invalidTime"));
		}

		let threadInfo;
		try {
			threadInfo = await api.getThreadInfo(threadID);
		} catch {
			return message.reply("❌ Cannot get group info.");
		}

		const adminIDs = (threadInfo.adminIDs || []).map(a => String(a.id || a));
		const botID = String(api.getCurrentUserID());

		if (!adminIDs.includes(botID)) {
			return message.reply(getLang("needAdminBot"));
		}

		return message.reply(getLang("confirmKick"), (err, info) => {
			if (err) return;
			global.GoatBot.onReaction.set(info.messageID, {
				commandName,
				messageID: info.messageID,
				author: senderID,
				action: "kick",
				threadID
			});
		});
	},

	onReaction: async function ({ api, event, Reaction, message, threadsData, usersData, getLang }) {
		const { userID } = event;
		const { author, action, threadID, messageID, totalCount } = Reaction;
		if (userID != author) return;

		global.GoatBot.onReaction.delete(messageID);

		// ===== KICK ALL =====
		if (action === "kickAll") {
			const inactiveList = await getInactiveMembers(api, threadID, threadsData, usersData);
			const total = inactiveList.length;

			if (total === 0) {
				return message.reply(getLang("noInactive"));
			}

			await message.reply(getLang("killingAll", total));

			const success = [];
			const failed = [];
			let done = 0;

			for (const m of inactiveList) {
				try {
					await api.removeUserFromGroup(m.userID, threadID);
					success.push(`${m.name} (${m.userID})`);
				} catch (e) {
					failed.push(`${m.name} (${m.userID})`);
				}
				done++;

				// Progress update every 15 members or at the end
				if (done % 15 === 0 || done === total) {
					try {
						await message.reply(getLang("progress", done, total, m.name));
					} catch (_) {}
				}

				// Delay to avoid rate limit / block
				await sleep(900);
			}

			let detail = "";
			if (success.length > 0) {
				// Show only first 30 names to avoid message too long
				const show = success.slice(0, 30);
				detail += "✅ Removed:\n" + show.join("\n");
				if (success.length > 30) detail += `\n... and ${success.length - 30} more`;
			}
			if (failed.length > 0) {
				detail += (detail ? "\n\n" : "") + "❌ Failed:\n" + failed.slice(0, 20).join("\n");
				if (failed.length > 20) detail += `\n... and ${failed.length - 20} more`;
			}

			return message.reply(getLang("killAllSuccess", total, success.length, failed.length, detail || "Done."));
		}

		// ===== NORMAL KICK (max 10) =====
		if (action === "kick") {
			await message.reply(getLang("killing"));

			const result = await executeKick(api, threadID, threadsData, usersData, 10);

			if (result.noOne) {
				return message.reply(getLang("noInactive"));
			}

			if (result.failed.length === 0) {
				return message.reply(getLang("killSuccess", result.success.length, result.success.join("\n")));
			}

			return message.reply(getLang("killPartial",
				result.success.length,
				result.failed.length,
				result.failed.join("\n")
			));
		}
	}
};

// ─── Helpers ───
function sleep(ms) {
	return new Promise(r => setTimeout(r, ms));
}

async function getInactiveMembers(api, threadID, threadsData, usersData) {
	let threadInfo;
	try {
		threadInfo = await api.getThreadInfo(threadID);
	} catch {
		return [];
	}

	const participantIDs = (threadInfo.participantIDs || []).map(String);
	const adminIDs = (threadInfo.adminIDs || []).map(a => String(a.id || a));
	const botID = String(api.getCurrentUserID());

	const threadData = await threadsData.get(threadID);
	const members = threadData.members || [];

	const inactive = [];

	for (const uid of participantIDs) {
		if (uid === botID) continue;
		if (adminIDs.includes(uid)) continue;

		const memberData = members.find(m => String(m.userID) === uid);
		const count = memberData ? (memberData.count || 0) : 0;

		if (count === 0) {
			let name = memberData?.name;
			if (!name) {
				try { name = await usersData.getName(uid); } catch { name = uid; }
			}
			inactive.push({ userID: uid, name: name || uid });
		}
	}

	return inactive;
}

async function executeKick(api, threadID, threadsData, usersData, max = 10) {
	const list = await getInactiveMembers(api, threadID, threadsData, usersData);
	const targets = list.slice(0, max);

	if (targets.length === 0) return { success: [], failed: [], noOne: true };

	const success = [];
	const failed = [];

	for (const m of targets) {
		try {
			await api.removeUserFromGroup(m.userID, threadID);
			success.push(`${m.name} (${m.userID})`);
		} catch (e) {
			failed.push(`${m.name} (${m.userID})`);
		}
		await sleep(800);
	}

	return { success, failed, noOne: false };
}
