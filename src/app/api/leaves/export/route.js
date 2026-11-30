// src/app/api/leaves/export/route.js
import { getCurrentUser, getDirectReportIds, assertDirectReport, handleApiError } from "@/lib/auth";
import { leaveService } from "@/services/leaveService";
import { LeaveFilterSchema } from "@/lib/validations";

// GET /api/leaves/export
export async function GET(request) {
  try {
    const user = getCurrentUser(request);
    const params = Object.fromEntries(new URL(request.url).searchParams);
    const filters = LeaveFilterSchema.parse(params);
    if (user.isManager && params.scope === "team") {
      if (filters.userId) await assertDirectReport(user.id, filters.userId);
      else filters.userIds = await getDirectReportIds(user.id);
    } else if (user.role === "EMPLOYEE") {
      filters.userId = user.id;
    }
    const leaves = await leaveService.exportAll(filters);
    return Response.json({ leaves });
  } catch (err) {
    return handleApiError(err);
  }
}
