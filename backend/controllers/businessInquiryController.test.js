const assert = require("node:assert/strict");
const test = require("node:test");

const BusinessInquiry = require("../models/BusinessInquiry");
const {
  createBusinessInquiry,
  getBusinessInquiries,
} = require("./businessInquiryController");

const validRegistration = {
  name: "Test User",
  phone: "+251911111111",
  businessType: "Other Service Business",
  tiktokUsername: "testuser",
  businessName: "Test Business",
  monthlyIncome: 50000,
  goals:
    "Grow my business using TikTok.\n\n--- የምዝገባ ተጨማሪ መረጃ ---\nBusiness name: Test Business",
  consent: true,
};

function createResponse() {
  return {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test("requires consent before accepting a new registration", async (t) => {
  const originalCreate = BusinessInquiry.create;
  let wasCreated = false;
  BusinessInquiry.create = async () => {
    wasCreated = true;
  };
  t.after(() => {
    BusinessInquiry.create = originalCreate;
  });

  const response = createResponse();
  await createBusinessInquiry(
    { body: { ...validRegistration, consent: false } },
    response,
  );

  assert.equal(response.statusCode, 400);
  assert.equal(wasCreated, false);
});

test("stores the registration fields and confirmed consent", async (t) => {
  const originalCreate = BusinessInquiry.create;
  const originalFindOne = BusinessInquiry.findOne;
  let savedRegistration;
  BusinessInquiry.findOne = () => ({ lean: async () => null });
  BusinessInquiry.create = async (registration) => {
    savedRegistration = registration;
  };
  t.after(() => {
    BusinessInquiry.create = originalCreate;
    BusinessInquiry.findOne = originalFindOne;
  });

  const response = createResponse();
  await createBusinessInquiry({ body: validRegistration }, response);

  assert.equal(response.statusCode, 201);
  assert.equal(savedRegistration.businessName, validRegistration.businessName);
  assert.equal(savedRegistration.monthlyIncome, validRegistration.monthlyIncome);
  assert.equal(savedRegistration.consent, true);
  assert.equal(savedRegistration.goals, "Grow my business using TikTok.");
});

test("rejects a repeated phone number for the new registration form", async (t) => {
  const originalCreate = BusinessInquiry.create;
  const originalFindOne = BusinessInquiry.findOne;
  let created = false;
  let duplicateQuery;

  BusinessInquiry.findOne = (query) => {
    duplicateQuery = query;
    return {
      lean: async () => ({ _id: "existing-registration" }),
    };
  };
  BusinessInquiry.create = async () => {
    created = true;
  };
  t.after(() => {
    BusinessInquiry.create = originalCreate;
    BusinessInquiry.findOne = originalFindOne;
  });

  const response = createResponse();
  await createBusinessInquiry({ body: validRegistration }, response);

  assert.equal(response.statusCode, 409);
  assert.equal(response.body.code, "ALREADY_REGISTERED");
  assert.equal(duplicateQuery.consent, true);
  assert.equal(duplicateQuery.phone.test("+251 911 111 111"), true);
  assert.equal(created, false);
});

test("lists only homepage registration submissions with contact consent", async (t) => {
  const originalFind = BusinessInquiry.find;
  const inquiries = [{ _id: "registration-id", consent: true }];
  let queryFilter;

  BusinessInquiry.find = (filter) => {
    queryFilter = filter;
    return {
      sort() {
        return this;
      },
      lean: async () => inquiries,
    };
  };
  t.after(() => {
    BusinessInquiry.find = originalFind;
  });

  const response = createResponse();
  await getBusinessInquiries({}, response);

  assert.deepEqual(queryFilter, { consent: true });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.body.inquiries, inquiries);
});
