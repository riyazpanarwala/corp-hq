// src/app/api/attendance/[id]/route.js
import { getCurrentUser, handleApiError, ApiError } from "@/lib/auth";
import { attendanceService } from "@/services/attendanceService";

// DELETE /api/attendance/[id] -- admin deletes an attendance record
export async function DELETE(request, { params }) {
  try {
    const user = getCurrentUser(request);
    if (user.role !== "ADMIN") throw new ApiError("Admin access required", 403);

    const { id: rawId } = await params;
    const id = Number(rawId);
    if (!Number.isInteger(id) || id <= 0) throw new ApiError("Invalid attendance ID", 422);

    await attendanceService.deleteEntry(id);
    return Response.json({ success: true });
  } catch (err) {
    return handleApiError(err);
  }
}
