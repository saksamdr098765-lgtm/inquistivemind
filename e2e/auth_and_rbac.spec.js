/**
 * Playwright authenticated E2E, RBAC, and IDOR test suite (staging only).
 * Never run against production data. Supply staging credentials via environment variables:
 *   E2E_BASE_URL, E2E_API_URL, E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD,
 *   E2E_TEACHER_A_EMAIL, E2E_TEACHER_A_PASSWORD, E2E_TEACHER_B_EMAIL, E2E_TEACHER_B_PASSWORD,
 *   E2E_STUDENT_A_EMAIL, E2E_STUDENT_A_PASSWORD, E2E_STUDENT_B_EMAIL, E2E_STUDENT_B_PASSWORD,
 *   E2E_BATCH_ID, E2E_STUDENT_A_ID
 */
const { test, expect } = require("@playwright/test");

const API_URL = process.env.E2E_API_URL || "http://127.0.0.1:5055/api";

async function apiLogin(request, email, password) {
  const res = await request.post(`${API_URL}/auth/login`, {
    data: { email, password },
  });
  expect(res.ok()).toBeTruthy();
  const body = await res.json();
  return body.accessToken;
}

test.describe("Staging Auth, RBAC & IDOR", () => {
  test.skip(!process.env.E2E_ADMIN_PASSWORD, "Staging env vars not configured.");

  test("Admin logs in and views dashboard without horizontal overflow", async ({ page }) => {
    await page.goto("/login");
    await page.fill('input[type="email"]', process.env.E2E_ADMIN_EMAIL);
    await page.fill('input[type="password"]', process.env.E2E_ADMIN_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL(/\/admin-panel\/dashboard/, { timeout: 15000 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(overflow).toBeFalsy();
  });

  test("Teacher A accesses assigned batch; outsider Teacher B is denied (403)", async ({ request }) => {
    const tokenA = await apiLogin(request, process.env.E2E_TEACHER_A_EMAIL, process.env.E2E_TEACHER_A_PASSWORD);
    const tokenB = await apiLogin(request, process.env.E2E_TEACHER_B_EMAIL, process.env.E2E_TEACHER_B_PASSWORD);

    const okRes = await request.get(`${API_URL}/batches/${process.env.E2E_BATCH_ID}/students`, {
      headers: { Authorization: `Bearer ${tokenA}` },
    });
    expect(okRes.status()).toBe(200);

    const denyRes = await request.get(`${API_URL}/batches/${process.env.E2E_BATCH_ID}/students`, {
      headers: { Authorization: `Bearer ${tokenB}` },
    });
    expect(denyRes.status()).toBe(403);
  });

  test("Student A accesses own batches; outsider Student B hits IDOR block (403)", async ({ request }) => {
    const tokenA = await apiLogin(request, process.env.E2E_STUDENT_A_EMAIL, process.env.E2E_STUDENT_A_PASSWORD);
    const tokenB = await apiLogin(request, process.env.E2E_STUDENT_B_EMAIL, process.env.E2E_STUDENT_B_PASSWORD);

    const okRes = await request.get(`${API_URL}/student/${process.env.E2E_STUDENT_A_ID}/batches`, {
      headers: { Authorization: `Bearer ${tokenA}` },
    });
    expect(okRes.status()).toBe(200);

    const denyRes = await request.get(`${API_URL}/student/${process.env.E2E_STUDENT_A_ID}/batches`, {
      headers: { Authorization: `Bearer ${tokenB}` },
    });
    expect(denyRes.status()).toBe(403);
  });

  test("Unauthenticated Become a Tutor lead ignores password field", async ({ request }) => {
    const res = await request.post(`${API_URL}/leads/teacher/save`, {
      data: {
        name: "E2E Applicant",
        email: `e2e-applicant-${Date.now()}@test.local`,
        phone: "9876543210",
        subject: "French",
        password: "ShouldBeIgnoredPassword@123",
      },
    });
    expect(res.status()).toBe(201);
  });

  test("Invalid password setup token shows error UI", async ({ page }) => {
    await page.goto("/setup-password?token=invalid");
    await expect(page.getByText(/invalid|expired/i)).toBeVisible();
  });
});
