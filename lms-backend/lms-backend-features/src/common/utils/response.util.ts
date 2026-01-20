export function successResponse(message: string, data: any = null) {
  return { success: true, message, data };
}

export function errorResponse(message: string, error: any = null) {
  return { success: false, message, error };
}





