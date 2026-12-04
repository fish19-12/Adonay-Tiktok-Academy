const { Telegraf, Markup, Input } = require("telegraf");
const { recordTelegramChat } = require("./chatDiscovery");
const academyPrograms = require("../config/academyPrograms");
const reviewRegistrationPayment = require("../services/registrationPaymentReview");
const handleCommunityJoinRequest = require("../services/communityJoinRequests");
const Registration = require("../models/Registration");

const WEBSITE_URL = "https://www.adonaytiktokacademy.com";
const DEFAULT_MINI_APP_URL = "https://www.adonaytiktokacademy.com/app";
const PERSONAL_TRAINING_URL = "https://adoni444.vercel.app/";
const BOT_DESCRIPTION =
  "🚀 ADONAY TIKTOK ACADEMY\n\n" +
  "ይህ ቦት የግልም ሆነ የንግድ የቲክቶክ አካውንትዎን በስኬት ለማሳደግ ይረዳዎታል።\n\n" +
  "ለግል አጠቃቀም፦ ተከታዮችን ለመጨመር፣ የግል ብራንድዎን ለመገንባት እና በቲክቶክ ተፅዕኖዎን ለማሳደግ።\n\n" +
  "ለንግድ ስራ፦ ምርቶችዎንና አገልግሎቶችዎን ለማስተዋወቅ፣ ብዙ ደንበኞችን ለማፍራት፣ ሽያጭን ለማሳደግ እና ቢዝነስዎን ለማስፋፋት።\n\n" +
  "🎓 ውጤታማ ስልጠናዎችንና ጠቃሚ የትምህርት ግብዓቶችን ያግኙ።\n\n" +
  "🎯 ይማሩ። ይድጉ። ይሸጡ። ስኬትዎን ይገንቡ!";
const FAQ_ANSWER =
  "<b>❔ ተደጋጋሚ ጥያቄዎች</b>\n\n" +
  "<b>🎬 በስልጠናው ምን እማራለሁ?</b>\nየአጭር ቪዲዮ ይዘት አፈጣጠር፣ የቲክቶክ ስትራቴጂ፣ ታዳሚን ማግኘትና የግል ብራንድ ግንባታን ይማራሉ።\n\n" +
  "<b>📝 እንዴት እመዝገባለሁ?</b>\nከታች ያለውን <b>አካዳሚውን ይክፈቱ</b> የሚለውን ቁልፍ ይጫኑ፣ የምዝገባ ቅጹን ይሙሉና ያስገቡ። የሚቀጥለውን እርምጃ ቡድናችን ያሳውቅዎታል።\n\n" +
  "<b>🌱 ቀድሞ የቲክቶክ ልምድ ያስፈልጋል?</b>\nአያስፈልግም። ስልጠናው ለጀማሪዎችም ሆነ ለይዘት ፈጣሪዎች ተስማሚ በሆነ ተግባራዊ መንገድ ይካሄዳል።\n\n" +
  "<b>👥 ስልጠናው ለማን ነው?</b>\nለይዘት ፈጣሪዎች፣ ለሥራ ፈጣሪዎች፣ ለባለሙያዎችና ለንግድ ድርጅቶች።\n\n" +
  "<b>📍 ስልጠናው የት ይካሄዳል?</b>\nየሪል እስቴት ወኪሎች ስልጠና በአካል ይካሄዳል። ስለ ሌሎች ፕሮግራሞች ዝርዝር በአካዳሚው መተግበሪያ ይመልከቱ።";
const ABOUT_ANSWER =
  "<b>✨ አዶናይ ቲክቶክ አካዳሚ</b>\n" +
  "በቲክቶክ፣ በአጭር ቪዲዮ ይዘት፣ በግል ብራንድ ግንባታና በዲጂታል ዕድገት ላይ ተግባራዊ እውቀት የሚያገኙበት የትምህርት መድረክ ነው።\n\n" +
  "<b>👤 መስራችና የአካዳሚው መሪ</b>\n" +
  "<b>Adonay hailemikael</b>\n" +
  "በይዘት አፈጣጠር፣ በስትራቴጂና በትምህርት ተግባራዊ የዲጂታል ክህሎቶችን እንዲገነቡ ይመራሉ።\n\n" +
  "<b>01 · ተልዕኮአችን</b>\n" +
  "ሰዎች በዲጂታል ዓለም የተሻለ ክህሎት፣ ብራንድ፣ ንግድና ዕድል እንዲገነቡ ተግባራዊ ትምህርትን ተደራሽ ማድረግ።\n\n" +
  "<b>02 · አቀራረባችን</b>\n" +
  "እውቀት በተግባር ሲውል ውጤት ያመጣል። ግልጽ ስትራቴጂን፣ ተግባራዊ ግንዛቤንና በእውነተኛ ሥራ ላይ መተግበርን እናበረታታለን።\n\n" +
  "<b>03 · ማህበረሰባችን</b>\n" +
  "ለይዘት ፈጣሪዎች፣ ለባለሙያዎች፣ ለንግድ ድርጅቶችና ለወደፊት የዲጂታል መሪዎች የተዘጋጀ የመማሪያ ማህበረሰብ።\n\n" +
  "<b>🚀 የሚያዳብሩት</b>\n" +
  "✦ <b>ይዘት</b> · ጠንካራ አጭር ቪዲዮዎችን መፍጠር\n" +
  "✦ <b>ስትራቴጂ</b> · በዓላማ መለጠፍ\n" +
  "✦ <b>ታዳሚ</b> · ትክክለኛውን ሰው ማግኘትና ማገናኘት\n" +
  "✦ <b>በራስ መተማመን</b> · ችሎታዎን በማዳበር ማደግ\n\n" +
  "<i>ይማሩ። ይፍጠሩ። ያድጉ።</i>";
let activeBot = null;
let pollingActive = false;
let pollingFailureStatus = null;
const communityChatReadiness = new Map();

function classifyPollingFailure(error) {
  const errorCode = error?.response?.error_code || error?.code;
  const message = String(error?.response?.description || error?.message || "");
  if (
    Number(errorCode) === 409 ||
    /terminated by other getupdates|conflict/i.test(message)
  ) {
    return "polling_conflict";
  }
  if (
    Number(errorCode) === 401 ||
    /unauthorized|invalid token/i.test(message)
  ) {
    return "bot_token_invalid";
  }
  return "bot_connection_failed";
}

function launchTelegramPolling(bot) {
  pollingActive = false;
  bot
    .launch(
      {
        allowedUpdates: [
          "message",
          "edited_message",
          "channel_post",
          "edited_channel_post",
          "callback_query",
          "chat_join_request",
          "my_chat_member",
          "chat_member",
        ],
      },
      () => {
        pollingActive = true;
        pollingFailureStatus = null;
        console.info("Telegram bot connected; long polling is active.");
      },
    )
    .catch((error) => {
      pollingActive = false;
      pollingFailureStatus = classifyPollingFailure(error);
      console.error(
        "Telegram bot polling failed:",
        pollingFailureStatus,
        error?.response?.description || error?.message || "unknown error",
      );
      const retryTimer = setTimeout(() => launchTelegramPolling(bot), 15000);
      retryTimer.unref?.();
    });
}

function escapeHtml(value) {
  return String(value).replace(
    /[&<>\"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '\"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

function websiteUrl(screen) {
  const paths = {
    home: "/",
    register: "/register",
    training: "/services",
    webinars: "/webinars",
    faq: "/faq",
    profile: "/about",
  };
  return `${WEBSITE_URL}${paths[screen] || "/"}`;
}

function miniAppUrl(screen) {
  let url;
  try {
    url = new URL(process.env.TELEGRAM_MINI_APP_URL || DEFAULT_MINI_APP_URL);
  } catch {
    url = new URL(DEFAULT_MINI_APP_URL);
  }
  if (url.protocol !== "https:") url = new URL(DEFAULT_MINI_APP_URL);
  if (screen === "home") url.searchParams.delete("screen");
  else url.searchParams.set("screen", screen);
  return url.toString();
}

function appButton(screen, label = "አካዳሚውን ይክፈቱ") {
  const url = miniAppUrl(screen);
  return url
    ? Markup.button.webApp(label, url)
    : Markup.button.url("ድረ ገጹን ይክፈቱ", websiteUrl(screen));
}

function supportUrl() {
  const username = (process.env.TELEGRAM_SUPPORT_USERNAME || "")
    .trim()
    .replace(/^@/, "");
  return /^[A-Za-z0-9_]{5,32}$/.test(username)
    ? `https://t.me/${username}`
    : `${WEBSITE_URL}/faq`;
}

function telegramInviteUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      ["t.me", "www.t.me"].includes(url.hostname)
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function adminTelegramIds(environment = process.env) {
  return new Set(
    (environment.ADMIN_TELEGRAM_IDS || "")
      .split(/[\s,]+/)
      .map((id) => id.trim())
      .filter((id) => /^\d+$/.test(id)),
  );
}

function canReviewPayments(environment = process.env) {
  return paymentReviewerTelegramIds(environment).size > 0;
}

function paymentReviewerTelegramIds(environment = process.env) {
  return new Set(
    (environment.PAYMENT_REVIEW_TELEGRAM_IDS || "")
      .split(/[\s,]+/)
      .map((id) => id.trim())
      .filter((id) => /^\d+$/.test(id)),
  );
}

function paymentReviewStatus(
  environment = process.env,
  isPolling = pollingActive,
) {
  if (!environment.TELEGRAM_BOT_TOKEN) return "bot_not_configured";
  if (!canReviewPayments(environment))
    return "payment_reviewers_not_configured";
  if (!isPolling) return pollingFailureStatus || "bot_not_polling";
  return "ready";
}

function formatDiscoveredChatIds(chats) {
  const relevantChats = chats.filter((chat) =>
    ["student_group", "announcements_channel"].includes(chat.classification),
  );
  if (relevantChats.length === 0) {
    return "No group or channel has been detected yet. Add the bot to each chat, send a group command, and publish a channel post, then try again.";
  }

  return [
    "<b>Detected Academy Telegram chats</b>",
    ...relevantChats.map(
      (chat) =>
        `<b>${chat.classification === "student_group" ? "Student group" : "Learning channel"}:</b> <code>${escapeHtml(chat.id)}</code>\n${escapeHtml(chat.title || "Untitled chat")}`,
    ),
    "\nUse these IDs for TELEGRAM_STUDENT_GROUP_ID and TELEGRAM_ANNOUNCEMENTS_CHANNEL_ID in the backend environment.",
  ].join("\n\n");
}

async function notifyPaymentReview(registration, receiptBuffer, mimeType) {
  const bot = getTelegramBot();
  const reviewers = [...paymentReviewerTelegramIds()];
  if (!bot || !pollingActive || reviewers.length === 0) {
    throw new Error("Telegram payment review is not configured.");
  }

  const method = registration.paymentMethod === "cbe" ? "CBE" : "Telebirr";
  const account =
    registration.paymentMethod === "cbe"
      ? process.env.PAYMENT_CBE_ACCOUNT_NUMBER
      : process.env.PAYMENT_TELEBIRR_NUMBER;
  const caption =
    `<b>የክፍያ ማረጋገጫ - እባክዎ ይመርምሩ</b>\n\n` +
    `<b>የተመዝጋቢ ስም:</b> ${escapeHtml(registration.name)}\n` +
    `<b>ስልክ:</b> ${escapeHtml(registration.phone)}\n` +
    `<b>ኢሜይል:</b> ${escapeHtml(registration.email)}\n` +
    `<b>የክፍያ ዘዴ:</b> ${method}\n` +
    `<b>መጠን:</b> ${escapeHtml(registration.paymentAmountEtb)} ብር\n` +
    `<b>የተከፈለው ሂሳብ:</b> ${escapeHtml(account || "የተዋቀረ ሂሳብ")}\n` +
    `<b>የምዝገባ ቁጥር:</b> <code>${registration._id}</code>`;
  const keyboard = Markup.inlineKeyboard([
    [
      Markup.button.callback(
        "✅ ክፍያውን አጽድቅ",
        `pay:approve:${registration._id}`,
      ),
      Markup.button.callback(
        "❌ ክፍያውን ውድቅ አድርግ",
        `pay:reject:${registration._id}`,
      ),
    ],
  ]);
  const extension =
    mimeType === "image/png"
      ? "png"
      : mimeType === "image/webp"
        ? "webp"
        : "jpg";
  const deliveries = await Promise.allSettled(
    reviewers.map((adminId) =>
      bot.telegram.sendPhoto(
        adminId,
        Input.fromBuffer(receiptBuffer, `payment-receipt.${extension}`),
        { caption, parse_mode: "HTML", ...keyboard },
      ),
    ),
  );

  if (!deliveries.some((delivery) => delivery.status === "fulfilled")) {
    throw new Error("Telegram could not deliver the receipt to any admin.");
  }
}

function welcomeKeyboard() {
  return Markup.inlineKeyboard([
    [
      Markup.button.url(
        "👤 TikTok for Personal (ለግል አጠቃቀም)",
        PERSONAL_TRAINING_URL,
      ),
    ],
    [
      Markup.button.webApp(
        "🏢 TikTok for Business (ለንግድ ስራ)",
        miniAppUrl("business"),
      ),
    ],
  ]);
}

const welcomeText = (name = "") =>
  `🚀 <b>እንኳን ወደ ADONAY TIKTOK ACADEMY በደህና መጡ!</b>\n\n` +
  `${name ? `👋 እንኳን ደህና መጡ፣ ${escapeHtml(name)}!\n\n` : ""}` +
  "👋 የቲክቶክ የስኬት ጉዞዎ እዚህ ይጀምራል!\n\n" +
  "የትኛውን ዘርፍ መማር ይፈልጋሉ? 👇\n\n" +
  "👤 <b>TikTok for Personal</b>\n" +
  "የተከታዮች ብዛት ለማሳደግና የግል ብራንድዎን ለመገንባት።\n\n" +
  "🏢 <b>TikTok for Business</b>\n" +
  "ቢዝነስዎን ለማስተዋወቅ፣ ደንበኞችን ለማፍራትና ሽያጭዎን ለማሳደግ።\n\n" +
  "👇 የሚፈልጉትን ይምረጡና ምዝገባዎን ይጀምሩ!\n\n" +
  "🚀 <b>ADONAY TIKTOK ACADEMY</b>\n" +
  "<i>Where Creativity Meets Growth! ✨</i>";

async function createApprovedCommunityInvites(
  registration,
  bot = getTelegramBot(),
  environment = process.env,
  now = Date.now(),
) {
  if (registration.status !== "approved") return null;

  if (!registration.telegramUserId) {
    return {
      studentGroupUrl: null,
      announcementsUrl: null,
      studentGroupStatus: "identity_required",
      announcementsStatus: "identity_required",
    };
  }

  const inviteTargets = [
    ["studentGroup", environment.TELEGRAM_STUDENT_GROUP_ID],
    ["announcementsChannel", environment.TELEGRAM_ANNOUNCEMENTS_CHANNEL_ID],
  ];
  const communityInvites = registration.communityInvites || {};
  const inviteStatuses = {};
  const expiresAt = new Date(now + 30 * 24 * 60 * 60 * 1000);
  let changed = false;

  for (const [key, chatId] of inviteTargets) {
    if (!chatId || !/^-?\d+$/.test(chatId)) {
      inviteStatuses[key] = "not_configured";
      continue;
    }
    if (!bot) {
      inviteStatuses[key] = "bot_unavailable";
      continue;
    }

    let readiness = communityChatReadiness.get(chatId);
    if (!readiness || readiness.expiresAt <= now) {
      try {
        const chat = await bot.telegram.getChat(chatId);
        if (chat.type === "group") {
          readiness = {
            status: "upgrade_required",
            expiresAt: now + 5 * 60 * 1000,
          };
        } else if (chat.username) {
          readiness = {
            status: "make_private",
            expiresAt: now + 5 * 60 * 1000,
          };
        } else {
          const botInfo = await bot.telegram.getMe();
          const membership = await bot.telegram.getChatMember(
            chatId,
            botInfo.id,
          );
          if (
            !["administrator", "creator"].includes(membership.status) ||
            membership.can_invite_users === false
          ) {
            readiness = {
              status: "permission_required",
              expiresAt: now + 60 * 1000,
            };
          } else if (
            key === "studentGroup" &&
            membership.status !== "creator" &&
            membership.can_restrict_members !== true
          ) {
            readiness = {
              status: "restrict_members_required",
              expiresAt: now + 60 * 1000,
            };
          } else if (key === "studentGroup") {
            if (!chat.permissions) {
              readiness = {
                status: "permission_required",
                expiresAt: now + 60 * 1000,
              };
            } else {
              await bot.telegram.setChatPermissions(chatId, {
                ...chat.permissions,
                can_invite_users: false,
              });
              readiness = {
                status: "ready",
                membersCannotInvite: true,
                expiresAt: now + 5 * 60 * 1000,
              };
            }
          } else {
            readiness = {
              status: "ready",
              expiresAt: now + 5 * 60 * 1000,
            };
          }
        }
      } catch (error) {
        const errorMessage = String(
          error?.response?.description ||
            error?.description ||
            error?.message ||
            "",
        );
        readiness = {
          status:
            /administrator|invite users|not enough rights|permission/i.test(
              errorMessage,
            )
              ? "permission_required"
              : "invite_unavailable",
          expiresAt: now + 60 * 1000,
        };
        console.error(
          `[Telegram] Could not verify ${key} access settings:`,
          error?.code || error?.message || "unknown error",
        );
      }
      communityChatReadiness.set(chatId, readiness);
    }
    if (readiness.status !== "ready") {
      inviteStatuses[key] = readiness.status;
      continue;
    }

    const currentInvite = communityInvites[key];
    if (
      currentInvite?.url &&
      currentInvite.requiresJoinApproval === true &&
      currentInvite.expiresAt &&
      new Date(currentInvite.expiresAt).getTime() > now
    ) {
      inviteStatuses[key] = "ready";
      continue;
    }

    try {
      if (currentInvite?.url) {
        await bot.telegram
          .revokeChatInviteLink(chatId, currentInvite.url)
          .catch(() => {});
      }
      const invite = await bot.telegram.createChatInviteLink(chatId, {
        creates_join_request: true,
        expire_date: Math.floor(expiresAt.getTime() / 1000),
      });
      communityInvites[key] = {
        url: invite.invite_link,
        expiresAt,
        requiresJoinApproval: true,
      };
      inviteStatuses[key] = "ready";
      changed = true;
    } catch (error) {
      const errorMessage = String(
        error?.response?.description ||
          error?.description ||
          error?.message ||
          "",
      );
      inviteStatuses[key] =
        /administrator|invite users|not enough rights|permission/i.test(
          errorMessage,
        )
          ? "permission_required"
          : "invite_unavailable";
      console.error(
        `[Telegram] Could not create approved ${key} invite:`,
        error?.code || error?.message || "unknown error",
      );
    }
  }

  if (changed) {
    registration.communityInvites = communityInvites;
    await registration.save();
  }

  return {
    studentGroupUrl: communityInvites.studentGroup?.url || null,
    announcementsUrl: communityInvites.announcementsChannel?.url || null,
    studentGroupStatus: inviteStatuses.studentGroup || "not_configured",
    announcementsStatus:
      inviteStatuses.announcementsChannel || "not_configured",
  };
}

async function revokeLegacyCommunityInvites(
  bot = getTelegramBot(),
  environment = process.env,
) {
  if (!bot) return;

  const legacyInvites = [
    [
      environment.TELEGRAM_STUDENT_GROUP_ID,
      environment.TELEGRAM_STUDENT_GROUP_URL ||
        "https://t.me/+KRece_7cHLZlOTJk",
    ],
    [
      environment.TELEGRAM_ANNOUNCEMENTS_CHANNEL_ID,
      environment.TELEGRAM_ANNOUNCEMENTS_CHANNEL_URL ||
        "https://t.me/+6m8OBjwrEgUxMzk0",
    ],
  ];

  await Promise.allSettled(
    legacyInvites.map(([chatId, inviteUrl]) => {
      const safeUrl = telegramInviteUrl(inviteUrl);
      if (!chatId || !/^-?\d+$/.test(chatId) || !safeUrl) return null;
      return bot.telegram.revokeChatInviteLink(chatId, safeUrl).catch(() => {
        console.warn(
          "[Telegram] Could not revoke a legacy community invite; verify the bot's admin permissions.",
        );
      });
    }),
  );
}

function startTelegramBot() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.info(
      "Telegram bot is not started: TELEGRAM_BOT_TOKEN is not configured.",
    );
    return null;
  }

  const bot = new Telegraf(token);
  activeBot = bot;
  bot.on(
    [
      "message",
      "edited_message",
      "channel_post",
      "edited_channel_post",
      "my_chat_member",
      "chat_member",
    ],
    (ctx, next) => {
      const membershipUpdate = ctx.myChatMember || ctx.chatMember;
      recordTelegramChat(
        ctx.chat,
        ctx.updateType,
        membershipUpdate?.new_chat_member?.status || null,
      );
      return next();
    },
  );

  bot.on("chat_join_request", async (ctx) => {
    try {
      const result = await handleCommunityJoinRequest(
        ctx.chatJoinRequest,
        bot,
        Registration,
        process.env,
      );
      if (result.result === "approved") {
        console.info("Approved a verified student community join request.");
      } else if (result.result === "declined") {
        console.info("Declined an unverified community join request.");
      }
    } catch (error) {
      console.error(
        "[Telegram] Could not process community join request:",
        error?.code || error?.message || "unknown error",
      );
    }
  });

  const sendWelcome = (ctx) =>
    ctx.reply(welcomeText(ctx.from?.first_name), {
      ...welcomeKeyboard(),
      parse_mode: "HTML",
    });

  bot.start(sendWelcome);
  bot.help((ctx) =>
    ctx.reply(
      "<b>🤖 የአካዳሚው ቦት እገዛ</b>\n\n🚀 የአካዳሚውን መተግበሪያ ይክፈቱ\n📝 ለስልጠና ይመዝገቡ\n🎓 ያሉ ስልጠናዎችን ይመልከቱ\n📅 መጪ ዌቢናሮችን ይወቁ\n❔ ስለ አካዳሚው መረጃ ያግኙ\n💬 የድጋፍ ቡድኑን ያነጋግሩ\n\n<b>📌 ትዕዛዞች</b>\n/start - የአካዳሚውን ምናሌ ይክፈቱ\n/register - ለስልጠና ይመዝገቡ\n/courses - የስልጠና ፕሮግራሞች\n/account - የመለያ አማራጮች\n/payments - የክፍያ መረጃ\n/webinars - መጪ ዌቢናሮች\n/announcements - የአካዳሚው ዜናዎች\n/faq - ተደጋጋሚ ጥያቄዎች\n/support - ድጋፍ ያግኙ\n/about - ስለ አካዳሚው",
      { ...welcomeKeyboard(), parse_mode: "HTML" },
    ),
  );
  bot.command("register", (ctx) =>
    ctx.reply(
      "አካዳሚው የሚያቀርበውን ስልጠና ለመከታተል የምዝገባ ቅጹን ይሙሉ።",
      Markup.inlineKeyboard([
        [appButton("register", "📝 የምዝገባ ቅጹን ይክፈቱ")],
      ]),
    ),
  );
  bot.command("chatid", (ctx) => {
    if (!["group", "supergroup", "channel"].includes(ctx.chat?.type)) {
      return ctx.reply(
        "የቡድኑን መለያ ቁጥር ለማየት /chatid በቡድኑ ውስጥ ይጠቀሙ። የተገኙ የቡድንና የቻናል መለያዎችን ለማየት /chatids በግል ውይይት ይላኩ።",
      );
    }
    return ctx.reply(`Chat ID: <code>${escapeHtml(ctx.chat.id)}</code>`, {
      parse_mode: "HTML",
    });
  });
  bot.command("chatids", (ctx) => {
    if (!adminTelegramIds().has(String(ctx.from?.id || ""))) {
      return ctx.reply(
        "ይህን ትዕዛዝ መጠቀም የሚችሉት የአካዳሚው አስተዳዳሪዎች ብቻ ናቸው።",
      );
    }
    if (ctx.chat?.type !== "private") {
      return ctx.reply("ለግላዊነትዎ /chatids ትዕዛዙን በግል ውይይት ይላኩ።");
    }
    const { listDiscoveredTelegramChats } = require("./chatDiscovery");
    return ctx.reply(formatDiscoveredChatIds(listDiscoveredTelegramChats()), {
      parse_mode: "HTML",
    });
  });
  bot.command("myid", (ctx) => {
    if (ctx.chat?.type !== "private") {
      return ctx.reply("ለግላዊነትዎ /myid ትዕዛዙን በግል ውይይት ይላኩ።");
    }
    return ctx.reply(
      `የቴሌግራም መለያ ቁጥርዎ፦ <code>${escapeHtml(ctx.from.id)}</code>`,
      {
        parse_mode: "HTML",
      },
    );
  });
  bot.command("courses", (ctx) => {
    const programs = academyPrograms
      .filter((program) => program.status === "available")
      .map(
        (program) =>
          `• <b>${escapeHtml(program.title)}</b>\n${escapeHtml(program.description)}`,
      );
    const details = programs.length
      ? `${programs.join("\n\n")}\n\nምዝገባ ሲከፈት ሌሎች ፕሮግራሞችንም እናሳውቃለን።`
      : "በአሁኑ ጊዜ ምዝገባ የተከፈተለት ፕሮግራም የለም።";
    return ctx.reply(`<b>🎓 የሚገኙ ስልጠናዎች</b>\n\n${details}`, {
      ...Markup.inlineKeyboard([
        [appButton("training", "🎬 ፕሮግራሞችን ይመልከቱ")],
      ]),
      parse_mode: "HTML",
    });
  });
  bot.command("account", (ctx) =>
    ctx.reply(
      "የአካዳሚውን መተግበሪያ በመክፈት የመለያ አማራጮችን ይመልከቱ። የቴሌግራም መለያዎ በመተግበሪያው ይረጋገጣል፤ የአካዳሚው ምዝገባና የክፍያ መረጃ ግን ከዚህ መለያ ጋር ገና አልተገናኘም።",
      Markup.inlineKeyboard([[appButton("profile", "👤 መለያዬን ይክፈቱ")]]),
    ),
  );
  bot.command("payments", (ctx) =>
    ctx.reply(
      "ይፋዊ የCBEና የTelebirr የክፍያ መመሪያዎችን ለማየትና የክፍያ ደረሰኝዎን ለማስገባት የአካዳሚውን መተግበሪያ ይክፈቱ። የይለፍ ቃልዎን፣ የክፍያ መረጃዎን ወይም ደረሰኝዎን በይፋዊ ውይይት ወይም ላልታወቀ ሰው አይላኩ።",
    ),
  );
  bot.command("webinars", async (ctx) => {
    let sessions;
    try {
      const Webinar = require("../models/Webinar");
      sessions = await Webinar.find({
        status: { $in: ["scheduled", "live"] },
        accessType: { $ne: "private" },
        $or: [{ scheduledAt: null }, { scheduledAt: { $gte: new Date() } }],
      })
        .select("title scheduledAt")
        .sort({ scheduledAt: 1 })
        .limit(5)
        .lean();
    } catch {
      return ctx.reply(
        "የሚመጡ ዌቢናሮች መረጃ ለጊዜው አልተገኘም። እባክዎ በአካዳሚው መተግበሪያ ይመልከቱ።",
        Markup.inlineKeyboard([
          [appButton("webinars", "📅 ዌቢናሮችን ይመልከቱ")],
        ]),
      );
    }
    const details = sessions.length
      ? sessions
          .map((session) => {
            const date = session.scheduledAt
              ? new Date(session.scheduledAt).toLocaleString("am-ET", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })
              : "ሰዓቱ በቅርቡ ይገለጻል";
            return `• <b>${escapeHtml(session.title)}</b>\n${escapeHtml(date)}`;
          })
          .join("\n\n")
      : "በአሁኑ ጊዜ የታቀደ የሕዝብ ዌቢናር የለም።";
    return ctx.reply(`<b>📅 መጪ ዌቢናሮች</b>\n\n${details}`, {
      ...Markup.inlineKeyboard([
        [appButton("webinars", "📅 ዌቢናሮችን ይመልከቱ")],
      ]),
      parse_mode: "HTML",
    });
  });
  bot.command("announcements", (ctx) => {
    return ctx.reply(
      "ምዝገባዎ ከተፈቀደ በኋላ የአካዳሚውን የቡድንና የቻናል መጋበዣ አገናኞች በመተግበሪያው ያገኛሉ።",
    );
  });
  bot.command("faq", (ctx) => ctx.reply(FAQ_ANSWER, { parse_mode: "HTML" }));
  bot.command("support", (ctx) =>
    ctx.reply(
      "ከአካዳሚው የድጋፍ ቡድን ጋር ለመገናኘት ከታች ያለውን ቁልፍ ይጫኑ። የይለፍ ቃልዎን ወይም የክፍያ ሚስጥራዊ መረጃዎን አያጋሩ።",
      Markup.inlineKeyboard([
        [Markup.button.url("💬 ድጋፍን ያነጋግሩ", supportUrl())],
      ]),
    ),
  );
  bot.command("about", (ctx) =>
    ctx.reply(ABOUT_ANSWER, { parse_mode: "HTML" }),
  );

  bot.action(/^open:(register|training|profile|webinars|faq)$/, async (ctx) => {
    const screen = ctx.match[1];
    await ctx.answerCbQuery();
    return ctx.reply(
      "በአካዳሚው መተግበሪያ ውስጥ ይቀጥሉ።",
      Markup.inlineKeyboard([[appButton(screen, "🚀 በአካዳሚው ይቀጥሉ")]]),
    );
  });
  bot.action("payments", async (ctx) => {
    await ctx.answerCbQuery();
    return ctx.reply(
      "ይፋዊ የCBEና የTelebirr የክፍያ መመሪያዎችን ለማየትና የክፍያ ደረሰኝዎን ለማስገባት የአካዳሚውን መተግበሪያ ይክፈቱ። የይለፍ ቃልዎን፣ የክፍያ መረጃዎን ወይም ደረሰኝዎን በይፋዊ ውይይት ወይም ላልታወቀ ሰው አይላኩ።",
    );
  });
  bot.action("faq", async (ctx) => {
    await ctx.answerCbQuery();
    return ctx.reply(FAQ_ANSWER, { parse_mode: "HTML" });
  });
  bot.action("about", async (ctx) => {
    await ctx.answerCbQuery();
    return ctx.reply(ABOUT_ANSWER, { parse_mode: "HTML" });
  });

  bot.action(/^pay:(approve|reject):([a-f\d]{24})$/i, async (ctx) => {
    const actorId = String(ctx.from?.id || "");
    if (!adminTelegramIds().has(actorId)) {
      await ctx.answerCbQuery("ይህን ክፍያ የመገምገም ፈቃድ የለዎትም።", {
        show_alert: true,
      });
      return;
    }

    const decision = ctx.match[1] === "approve" ? "approved" : "rejected";
    try {
      const result = await reviewRegistrationPayment(ctx.match[2], decision);
      if (result.result === "not_found") {
        await ctx.answerCbQuery("ምዝገባው አልተገኘም።", {
          show_alert: true,
        });
        return;
      }
      if (result.result === "already_reviewed") {
        await ctx.answerCbQuery(
          `ይህ ክፍያ ከዚህ በፊት ${result.registration.paymentStatus === "approved" ? "ጸድቋል" : "ውድቅ ተደርጓል"}።`,
          { show_alert: true },
        );
        return;
      }

      await ctx.answerCbQuery(
        decision === "approved" ? "ክፍያው ጸድቋል።" : "ክፍያው ውድቅ ተደርጓል።",
      );
      const previousCaption = ctx.callbackQuery.message.caption || "";
      try {
        await ctx.editMessageCaption(
          `${previousCaption}\n\n<b>ውሳኔ:</b> ${decision === "approved" ? "ጸድቋል" : "ውድቅ ተደርጓል"} · ${escapeHtml(ctx.from.first_name || "አስተዳዳሪ")}`,
          { parse_mode: "HTML" },
        );
      } catch {
        console.warn(
          "[Telegram payment review] Could not update receipt caption.",
        );
      }
    } catch (error) {
      console.error("[Telegram payment review] Decision failed:", error);
      await ctx.answerCbQuery("የክፍያውን ሁኔታ ማዘመን አልተቻለም። እንደገና ይሞክሩ።", {
        show_alert: true,
      });
    }
  });

  bot.catch(() => console.error("Telegram bot could not process an update."));
  bot.telegram
    .setMyCommands([
      { command: "start", description: "የአካዳሚውን ምናሌ ይክፈቱ" },
      { command: "help", description: "የቦቱን አጠቃቀም ይወቁ" },
      { command: "register", description: "ለስልጠና ይመዝገቡ" },
      { command: "chatid", description: "የቡድን ወይም ቻናል መለያ ይመልከቱ" },
      { command: "chatids", description: "የተገኙ መለያዎችን ይመልከቱ (አስተዳዳሪ)" },
      { command: "myid", description: "የቴሌግራም መለያዎን ይመልከቱ" },
      { command: "courses", description: "ያሉ የስልጠና ፕሮግራሞችን ይመልከቱ" },
      { command: "account", description: "የመለያ አማራጮችን ይክፈቱ" },
      { command: "payments", description: "የክፍያ መመሪያ ያግኙ" },
      { command: "webinars", description: "መጪ ዌቢናሮችን ይመልከቱ" },
      { command: "announcements", description: "የአካዳሚውን ዜና ይከታተሉ" },
      { command: "faq", description: "ተደጋጋሚ ጥያቄዎችን ያንብቡ" },
      { command: "support", description: "የአካዳሚውን ድጋፍ ያግኙ" },
      { command: "about", description: "ስለ አካዳሚው ይወቁ" },
    ])
    .catch(() => console.error("Telegram command setup failed."));

  bot.telegram
    .setChatMenuButton({
      menuButton: {
        type: "web_app",
        text: "ይግቡ",
        web_app: { url: miniAppUrl("home") },
      },
    })
    .catch((error) =>
      console.error(
        "Telegram Mini App menu setup failed:",
        error?.response?.description || error?.message || "unknown error",
      ),
    );

  bot.telegram
    .setMyDescription(BOT_DESCRIPTION)
    .then(() => console.info("Telegram bot description synchronized."))
    .catch((error) =>
      console.error(
        "Telegram bot description setup failed:",
        error?.response?.description || error?.message || "unknown error",
      ),
    );

  bot.telegram
    .setMyShortDescription(
      "ይማሩ። ይፍጠሩ። ያድጉ። ከአዶናይ ቲክቶክ አካዳሚ ተግባራዊ ትምህርት።",
    )
    .catch(() => console.error("Telegram bot short description setup failed."));

  launchTelegramPolling(bot);
  revokeLegacyCommunityInvites(bot).catch(() => {
    console.warn(
      "[Telegram] Legacy community invite cleanup did not complete.",
    );
  });
  console.info("Telegram bot polling startup requested.");
  return bot;
}

function getTelegramBot() {
  return activeBot;
}

function isTelegramPollingActive() {
  return pollingActive;
}

module.exports = startTelegramBot;
module.exports.getTelegramBot = getTelegramBot;
module.exports.isTelegramPollingActive = isTelegramPollingActive;
module.exports.miniAppUrl = miniAppUrl;
module.exports.supportUrl = supportUrl;
module.exports.telegramInviteUrl = telegramInviteUrl;
module.exports.welcomeKeyboard = welcomeKeyboard;
module.exports.welcomeText = welcomeText;
module.exports.botDescription = BOT_DESCRIPTION;
module.exports.faqAnswer = FAQ_ANSWER;
module.exports.aboutAnswer = ABOUT_ANSWER;
module.exports.canReviewPayments = canReviewPayments;
module.exports.paymentReviewerTelegramIds = paymentReviewerTelegramIds;
module.exports.notifyPaymentReview = notifyPaymentReview;
module.exports.adminTelegramIds = adminTelegramIds;
module.exports.paymentReviewStatus = paymentReviewStatus;
module.exports.classifyPollingFailure = classifyPollingFailure;
module.exports.formatDiscoveredChatIds = formatDiscoveredChatIds;
module.exports.createApprovedCommunityInvites = createApprovedCommunityInvites;
module.exports.revokeLegacyCommunityInvites = revokeLegacyCommunityInvites;
module.exports.handleCommunityJoinRequest = handleCommunityJoinRequest;
