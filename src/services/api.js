

const API_URL = "https://elder-backend-a7db.vercel.app";


function authHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}


export function getErrorMessage(detail) {
  if (!detail) return "An error occurred.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) {
    return detail.map((err) => err.msg || JSON.stringify(err)).join(", ");
  }
  return detail.message || JSON.stringify(detail);
}


export async function loginUser(email, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  return { response, data };
}

export async function signupUser(userData) {
  const response = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  const data = await response.json();
  return { response, data };
}


export async function fetchUser(userId) {
  const response = await fetch(`${API_URL}/users/${userId}`, {
    headers: authHeaders(),
  });
  return { response, data: response.ok ? await response.json() : null };
}

export async function updateUser(userId, updateBody) {
  const response = await fetch(`${API_URL}/users/${userId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(updateBody),
  });
  const data = await response.json();
  return { response, data };
}

export async function fetchNurses() {
  const response = await fetch(`${API_URL}/users/nurses`, {
    headers: authHeaders(),
  });
  return response.ok ? await response.json() : [];
}


export async function fetchPatientAppointments(patientId) {
  const response = await fetch(
    `${API_URL}/appointments/patient/${patientId}?t=${Date.now()}`,
    { headers: authHeaders() }
  );
  if (!response.ok) throw new Error("Failed to fetch appointments");
  return response.json();
}

export async function fetchNurseAppointments(nurseId) {
  const response = await fetch(`${API_URL}/appointments/nurse/${nurseId}`, {
    headers: authHeaders(),
  });
  if (response.status === 401) throw new Error("Unauthorized");
  if (!response.ok) {
    const err = await response.json();
    throw new Error(getErrorMessage(err.detail) || "Server Error");
  }
  return response.json();
}

export async function createAppointment(appointmentData) {
  const response = await fetch(`${API_URL}/appointments/`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(appointmentData),
  });
  const data = await response.json();
  return { response, data };
}

export async function updateAppointmentStatus(id, status, notes) {
  const body = { status };
  if (notes !== undefined) body.notes = notes;
  const response = await fetch(`${API_URL}/appointments/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  return { response, data };
}


export async function fetchPatientVitals(patientId) {
  const response = await fetch(`${API_URL}/vitals/patient/${patientId}`, {
    headers: authHeaders(),
  });
  if (!response.ok) throw new Error("Failed to fetch vitals");
  return response.json();
}

export async function createVitals(vitalsData) {
  const response = await fetch(`${API_URL}/vitals/`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(vitalsData),
  });
  return response;
}


export async function submitReview(reviewData) {
  const response = await fetch(`${API_URL}/reviews/`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(reviewData),
  });
  const data = await response.json();
  return { response, data };
}

export async function checkReview(appointmentId) {
  const response = await fetch(`${API_URL}/reviews/check/${appointmentId}`, {
    headers: authHeaders(),
  });
  if (!response.ok) return null;
  return response.json();
}


export async function fetchCommunities() {
  const response = await fetch(`${API_URL}/communities/`, {
    headers: authHeaders(),
  });
  if (!response.ok) throw new Error("Failed to fetch communities");
  return response.json();
}

export async function fetchCommunityById(id) {
  const response = await fetch(`${API_URL}/communities/${id}`, {
    headers: authHeaders(),
  });
  if (!response.ok) throw new Error("Failed to fetch details");
  return response.json();
}

export async function fetchManagerCommunities(managerId) {
  const response = await fetch(`${API_URL}/communities/manager/${managerId}`, {
    headers: authHeaders(),
  });
  if (!response.ok) throw new Error("Failed to fetch community");
  return response.json();
}

export async function saveCommunity(commId, data) {
  const url = commId ? `${API_URL}/communities/${commId}` : `${API_URL}/communities/`;
  const method = commId ? "PUT" : "POST";
  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(data),
  });
  const resData = await response.json();
  return { response, data: resData };
}


export async function fetchPatientInquiries(patientId) {
  const response = await fetch(`${API_URL}/inquiries/patient/${patientId}`, {
    headers: authHeaders(),
  });
  if (!response.ok) return [];
  return response.json();
}

export async function fetchCommunityInquiries(communityId) {
  const response = await fetch(`${API_URL}/inquiries/community/${communityId}`, {
    headers: authHeaders(),
  });
  if (response.status === 401) throw new Error("Unauthorized");
  if (!response.ok) throw new Error("Failed to fetch inquiries");
  return response.json();
}

export async function createInquiry(data) {
  const response = await fetch(`${API_URL}/inquiries/`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(data),
  });
  const resData = await response.json();
  return { response, data: resData };
}

export async function updateInquiryStatus(id, status) {
  const response = await fetch(`${API_URL}/inquiries/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ status }),
  });
  return response;
}
