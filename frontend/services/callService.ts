import api from "./api";

export const startAICall = async () => {
  try {
    const phone = localStorage.getItem("phone_number");

    if (!phone) {
      alert("Phone number not found.");
      return;
    }

    const response = await api.post("/call", {
      phone_number: phone,
    });

    return response.data;
  } catch (error) {
    console.error(error);
    alert("Failed to start AI call.");
  }
};