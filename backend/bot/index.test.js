const test = require("node:test");
const assert = require("node:assert/strict");
const telegramBot = require("./index");

test("builds direct Mini App links for home and registration", () => {
  const previousUrl = process.env.TELEGRAM_MINI_APP_URL;
  process.env.TELEGRAM_MINI_APP_URL = "https://www.adonaytiktokacademy.com/app";

  assert.equal(
    telegramBot.miniAppUrl("home"),
    "https://www.adonaytiktokacademy.com/app",
  );
  assert.equal(
    telegramBot.miniAppUrl("register"),
    "https://www.adonaytiktokacademy.com/app?screen=register",
  );
  assert.equal(
    telegramBot.miniAppUrl("select"),
    "https://www.adonaytiktokacademy.com/app?screen=select",
  );

  if (previousUrl === undefined) delete process.env.TELEGRAM_MINI_APP_URL;
  else process.env.TELEGRAM_MINI_APP_URL = previousUrl;
});

test("uses the configured support username and a safe website fallback", () => {
  const previousUsername = process.env.TELEGRAM_SUPPORT_USERNAME;
  process.env.TELEGRAM_SUPPORT_USERNAME = "@Adonaytiktokacademysupport";
  assert.equal(
    telegramBot.supportUrl(),
    "https://t.me/Adonaytiktokacademysupport",
  );

  process.env.TELEGRAM_SUPPORT_USERNAME = "invalid handle";
  assert.equal(
    telegramBot.supportUrl(),
    "https://www.adonaytiktokacademy.com/faq",
  );

  if (previousUsername === undefined)
    delete process.env.TELEGRAM_SUPPORT_USERNAME;
  else process.env.TELEGRAM_SUPPORT_USERNAME = previousUsername;
});

test("Amharic welcome keyboard shows Personal first and Business second", () => {
  const rows = telegramBot.welcomeKeyboard().reply_markup.inline_keyboard;
  const buttons = rows.flat();
  assert.deepEqual(
    buttons.map((button) => button.text),
    [
      "👤 TikTok for Personal (ለግል አጠቃቀም)",
      "🏢 TikTok for Business (ለንግድ ስራ)",
    ],
  );
  assert.equal(
    buttons[0].url,
    "https://adoni444.vercel.app/",
  );
  assert.equal(
    buttons[1].web_app.url,
    "https://www.adonaytiktokacademy.com/",
  );
});

test("escapes Telegram HTML in the personalized welcome", () => {
  const message = telegramBot.welcomeText("<student>");
  assert.match(
    message,
    /🚀 <b>እንኳን ወደ ADONAY TIKTOK ACADEMY በደህና መጡ!<\/b>/,
  );
  assert.match(message, /👋 እንኳን ደህና መጡ፣ &lt;student&gt;!/);
  assert.match(message, /የቲክቶክ የስኬት ጉዞዎ እዚህ ይጀምራል/);
  assert.match(message, /የትኛውን ዘርፍ መማር ይፈልጋሉ/);
  assert.match(message, /TikTok for Business/);
  assert.match(message, /TikTok for Personal/);
  assert.ok(
    message.indexOf("TikTok for Personal") <
      message.indexOf("TikTok for Business"),
  );
  assert.doesNotMatch(
    message,
    /WELCOME TO ADONAY TIKTOK ACADEMY|Learn practical skills/,
  );
  assert.match(message, /የተከታዮች ብዛት ለማሳደግና/);
  assert.match(message, /ደንበኞችን ለማፍራትና ሽያጭዎን ለማሳደግ/);
  assert.doesNotMatch(message, /👋 እንኳን ደህና መጡ፣ <student>/);
});

test("sets the pre-start bot description in Amharic without changing the welcome", () => {
  const description = telegramBot.botDescription;

  assert.match(description, /^🚀 እንኳን ወደ Adonay TikTok Academy በደህና መጡ!/);
  assert.match(description, /TikTokን ለመዝናኛ ብቻ ሳይሆን ለገቢ ምንጭነት/);
  assert.match(description, /ተፅዕኖ ፈጣሪ ለመሆን/);
  assert.match(description, /የቢዝነስዎን ሽያጭ ለማሳደግ/);
  assert.match(description, /የስኬት ጉዞዎ ከአንድ እርምጃ ይጀምራል/);
  assert.match(description, /START የሚለውን በመጫን/);
  assert.doesNotMatch(description, /\*\*/);
  assert.ok(description.length <= 512);
  assert.match(telegramBot.welcomeText(), /TikTok for Personal/);
  assert.match(telegramBot.welcomeText(), /TikTok for Business/);
});

test("only approved registrations receive reusable one-person community invites", async () => {
  const calls = [];
  const defaultPermissionUpdates = [];
  const bot = {
    telegram: {
      async getChat(chatId) {
        return {
          id: chatId,
          type: "supergroup",
          permissions: {
            can_send_messages: true,
            can_invite_users: true,
          },
        };
      },
      async getMe() {
        return { id: 900001 };
      },
      async getChatMember() {
        return {
          status: "administrator",
          can_invite_users: true,
          can_restrict_members: true,
        };
      },
      async setChatPermissions(chatId, permissions) {
        defaultPermissionUpdates.push({ chatId, permissions });
      },
      async createChatInviteLink(chatId, options) {
        calls.push({ chatId, options });
        return { invite_link: `https://t.me/+private-${chatId}` };
      },
    },
  };
  const environment = {
    TELEGRAM_STUDENT_GROUP_ID: "-100123",
    TELEGRAM_ANNOUNCEMENTS_CHANNEL_ID: "-100456",
  };
  const pending = { status: "pending", communityInvites: {} };
  assert.equal(
    await telegramBot.createApprovedCommunityInvites(
      pending,
      bot,
      environment,
      1000,
    ),
    null,
  );
  assert.equal(calls.length, 0);

  const approved = {
    status: "approved",
    telegramUserId: 445566,
    communityInvites: {},
    async save() {
      this.saved = true;
    },
  };
  const links = await telegramBot.createApprovedCommunityInvites(
    approved,
    bot,
    environment,
    1000,
  );
  assert.equal(calls.length, 2);
  assert.equal(calls[0].options.creates_join_request, true);
  assert.equal(defaultPermissionUpdates.length, 1);
  assert.equal(defaultPermissionUpdates[0].permissions.can_invite_users, false);
  assert.equal(defaultPermissionUpdates[0].permissions.can_send_messages, true);
  assert.equal(approved.saved, true);
  assert.equal(links.studentGroupUrl, "https://t.me/+private--100123");
  assert.equal(links.announcementsUrl, "https://t.me/+private--100456");

  await telegramBot.createApprovedCommunityInvites(
    approved,
    bot,
    environment,
    2000,
  );
  assert.equal(calls.length, 2);
});

test("legacy shared group and channel invite links are revoked at startup", async () => {
  const revoked = [];
  const bot = {
    telegram: {
      async revokeChatInviteLink(chatId, inviteLink) {
        revoked.push({ chatId, inviteLink });
        return true;
      },
    },
  };

  await telegramBot.revokeLegacyCommunityInvites(bot, {
    TELEGRAM_STUDENT_GROUP_ID: "-100123",
    TELEGRAM_ANNOUNCEMENTS_CHANNEL_ID: "-100456",
  });

  assert.equal(revoked.length, 2);
  assert.equal(revoked[0].inviteLink, "https://t.me/+KRece_7cHLZlOTJk");
  assert.equal(revoked[1].inviteLink, "https://t.me/+6m8OBjwrEgUxMzk0");
});

test("replaces a previously issued non-request invite with a join-request link", async () => {
  const revoked = [];
  const created = [];
  const bot = {
    telegram: {
      async getChat(chatId) {
        return {
          id: chatId,
          type: "supergroup",
          permissions: { can_send_messages: true },
        };
      },
      async getMe() {
        return { id: 900001 };
      },
      async getChatMember() {
        return {
          status: "administrator",
          can_invite_users: true,
          can_restrict_members: true,
        };
      },
      async setChatPermissions() {
        return true;
      },
      async revokeChatInviteLink(chatId, inviteUrl) {
        revoked.push({ chatId, inviteUrl });
      },
      async createChatInviteLink(chatId, options) {
        created.push({ chatId, options });
        return { invite_link: `https://t.me/+restricted-${chatId}` };
      },
    },
  };
  const registration = {
    status: "approved",
    telegramUserId: 445566,
    communityInvites: {
      studentGroup: {
        url: "https://t.me/+old-reusable-link",
        expiresAt: new Date(Date.now() + 60_000),
      },
    },
    async save() {},
  };
  const links = await telegramBot.createApprovedCommunityInvites(
    registration,
    bot,
    {
      TELEGRAM_STUDENT_GROUP_ID: "-100811",
      TELEGRAM_ANNOUNCEMENTS_CHANNEL_ID: "-100812",
    },
    Date.now(),
  );

  assert.equal(revoked.length, 1);
  assert.equal(revoked[0].inviteUrl, "https://t.me/+old-reusable-link");
  assert.ok(created.every(({ options }) => options.creates_join_request));
  assert.equal(links.studentGroupUrl, "https://t.me/+restricted--100811");
});

test("approved invite response identifies missing chat configuration", async () => {
  const registration = {
    status: "approved",
    telegramUserId: 445566,
    communityInvites: {},
  };
  const result = await telegramBot.createApprovedCommunityInvites(
    registration,
    { telegram: {} },
    {},
  );

  assert.equal(result.studentGroupUrl, null);
  assert.equal(result.announcementsUrl, null);
  assert.equal(result.studentGroupStatus, "not_configured");
  assert.equal(result.announcementsStatus, "not_configured");
});

test("approved invite response identifies missing Telegram admin permissions", async () => {
  const registration = {
    status: "approved",
    telegramUserId: 445566,
    communityInvites: {},
    async save() {},
  };
  const bot = {
    telegram: {
      async getChat() {
        throw new Error("Not enough rights to invite users");
      },
      async createChatInviteLink() {
        const error = new Error("Not enough rights to invite users");
        error.code = 400;
        throw error;
      },
    },
  };
  const result = await telegramBot.createApprovedCommunityInvites(
    registration,
    bot,
    {
      TELEGRAM_STUDENT_GROUP_ID: "-1001",
      TELEGRAM_ANNOUNCEMENTS_CHANNEL_ID: "-1002",
    },
  );

  assert.equal(result.studentGroupStatus, "permission_required");
  assert.equal(result.announcementsStatus, "permission_required");
});

test("public Telegram chats do not receive approved-only invite links", async () => {
  const bot = {
    telegram: {
      async getChat(chatId) {
        return {
          id: chatId,
          type: "supergroup",
          username: "public_academy_chat",
        };
      },
      async createChatInviteLink() {
        assert.fail("A public chat must not receive a private invite link");
      },
    },
  };
  const result = await telegramBot.createApprovedCommunityInvites(
    { status: "approved", telegramUserId: 445566, communityInvites: {} },
    bot,
    {
      TELEGRAM_STUDENT_GROUP_ID: "-1009871",
      TELEGRAM_ANNOUNCEMENTS_CHANNEL_ID: "-1009872",
    },
  );

  assert.equal(result.studentGroupUrl, null);
  assert.equal(result.announcementsUrl, null);
  assert.equal(result.studentGroupStatus, "make_private");
  assert.equal(result.announcementsStatus, "make_private");
});

test("basic Telegram groups require conversion before protected join requests", async () => {
  const bot = {
    telegram: {
      async getChat(chatId) {
        return { id: chatId, type: "group" };
      },
      async createChatInviteLink() {
        assert.fail("Basic groups must not receive join-request links");
      },
    },
  };
  const result = await telegramBot.createApprovedCommunityInvites(
    {
      status: "approved",
      telegramUserId: 445566,
      communityInvites: {},
    },
    bot,
    {
      TELEGRAM_STUDENT_GROUP_ID: "-1007781",
      TELEGRAM_ANNOUNCEMENTS_CHANNEL_ID: "",
    },
    Date.now(),
  );

  assert.equal(result.studentGroupStatus, "upgrade_required");
});

test("student group access requires restrict-members rights to disable member invites", async () => {
  const bot = {
    telegram: {
      async getChat(chatId) {
        return {
          id: chatId,
          type: "supergroup",
          permissions: { can_invite_users: true },
        };
      },
      async getMe() {
        return { id: 900001 };
      },
      async getChatMember() {
        return {
          status: "administrator",
          can_invite_users: true,
          can_restrict_members: false,
        };
      },
    },
  };
  const result = await telegramBot.createApprovedCommunityInvites(
    {
      status: "approved",
      telegramUserId: 445566,
      communityInvites: {},
    },
    bot,
    {
      TELEGRAM_STUDENT_GROUP_ID: "-1007782",
      TELEGRAM_ANNOUNCEMENTS_CHANNEL_ID: "",
    },
    Date.now(),
  );

  assert.equal(result.studentGroupUrl, null);
  assert.equal(result.studentGroupStatus, "restrict_members_required");
});

test("payment reviews are limited to configured numeric Telegram IDs", () => {
  const reviewers = telegramBot.adminTelegramIds({
    ADMIN_TELEGRAM_IDS: "123456, 789012 invalid -42",
  });

  assert.equal(reviewers.has("123456"), true);
  assert.equal(reviewers.has("789012"), true);
  assert.equal(reviewers.has("invalid"), false);
  assert.equal(reviewers.has("-42"), false);
  assert.equal(
    telegramBot.canReviewPayments({ ADMIN_TELEGRAM_IDS: "invalid" }),
    false,
  );
});

test("payment readiness identifies bot, reviewer, and polling requirements", () => {
  assert.equal(
    telegramBot.paymentReviewStatus({}, false),
    "bot_not_configured",
  );
  assert.equal(
    telegramBot.paymentReviewStatus({ TELEGRAM_BOT_TOKEN: "token" }, false),
    "payment_reviewers_not_configured",
  );
  assert.equal(
    telegramBot.paymentReviewStatus(
      {
        TELEGRAM_BOT_TOKEN: "token",
        PAYMENT_REVIEW_TELEGRAM_IDS: "12345",
      },
      false,
    ),
    "bot_not_polling",
  );
  assert.equal(
    telegramBot.paymentReviewStatus(
      {
        TELEGRAM_BOT_TOKEN: "token",
        PAYMENT_REVIEW_TELEGRAM_IDS: "12345",
      },
      true,
    ),
    "ready",
  );
});

test("payment receipt recipients are separate from the admin allowlist", () => {
  const recipients = telegramBot.paymentReviewerTelegramIds({
    ADMIN_TELEGRAM_IDS: "111,222",
    PAYMENT_REVIEW_TELEGRAM_IDS: "111 invalid",
  });

  assert.deepEqual([...recipients], ["111"]);
  assert.equal(
    telegramBot.paymentReviewerTelegramIds({ ADMIN_TELEGRAM_IDS: "111,222" })
      .size,
    0,
  );
});

test("classifies Telegram polling conflicts and invalid tokens", () => {
  assert.equal(
    telegramBot.classifyPollingFailure({
      response: { error_code: 409, description: "Conflict: getUpdates active" },
    }),
    "polling_conflict",
  );
  assert.equal(
    telegramBot.classifyPollingFailure({
      response: { error_code: 401, description: "Unauthorized" },
    }),
    "bot_token_invalid",
  );
  assert.equal(
    telegramBot.classifyPollingFailure(new Error("network unavailable")),
    "bot_connection_failed",
  );
});

test("chat ID helper formats only detected Academy groups and channels", () => {
  const result = telegramBot.formatDiscoveredChatIds([
    {
      id: "-100123",
      title: "Students <main>",
      classification: "student_group",
    },
    {
      id: "-100456",
      title: "Learning resources",
      classification: "announcements_channel",
    },
    { id: "999", title: "Private user", classification: "private" },
  ]);

  assert.match(result, /Student group:<\/b> <code>-100123<\/code>/);
  assert.match(result, /Learning channel:<\/b> <code>-100456<\/code>/);
  assert.match(result, /Students &lt;main&gt;/);
  assert.doesNotMatch(result, /<code>999<\/code>/);
});

test("chat ID helper explains how to discover chats when no updates exist", () => {
  const result = telegramBot.formatDiscoveredChatIds([]);
  assert.match(result, /Add the bot to each chat/);
});

test("FAQ reply explains registration and welcomes learners at every level", () => {
  assert.match(telegramBot.faqAnswer, /እንዴት እመዝገባለሁ/);
  assert.match(telegramBot.faqAnswer, /አካዳሚውን ይክፈቱ/);
  assert.match(telegramBot.faqAnswer, /ለጀማሪዎችም ሆነ/);
  assert.match(
    telegramBot.faqAnswer,
    /የሪል እስቴት ወኪሎች ስልጠና በአካል/,
  );
});

test("About reply covers the founder and academy's practical learning approach", () => {
  assert.match(telegramBot.aboutAnswer, /Adonay hailemikael/);
  assert.match(telegramBot.aboutAnswer, /መስራችና የአካዳሚው መሪ/);
  assert.match(telegramBot.aboutAnswer, /ተልዕኮአችን/);
  assert.match(telegramBot.aboutAnswer, /አቀራረባችን/);
  assert.match(telegramBot.aboutAnswer, /ማህበረሰባችን/);
  assert.match(telegramBot.aboutAnswer, /ይዘት/);
  assert.match(telegramBot.aboutAnswer, /ስትራቴጂ/);
  assert.match(telegramBot.aboutAnswer, /ታዳሚ/);
  assert.match(telegramBot.aboutAnswer, /በራስ መተማመን/);
});
