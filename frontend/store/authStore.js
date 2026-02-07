"use client";

import { create } from "zustand";

const useAuthStore = create((set) => {
  // Initialize state from localStorage only on client side
  const getInitialState = () => {
    if (typeof window !== "undefined") {
      return {
        isLoggedIn: !!localStorage.getItem("token"),
        userData: JSON.parse(localStorage.getItem("user") || "null"),
      };
    }
    return {
      isLoggedIn: false,
      userData: null,
    };
  };

  const initialState = getInitialState();

  return {
    ...initialState,
    login: () =>
      set({
        isLoggedIn: true,
        userData:
          typeof window !== "undefined"
            ? JSON.parse(localStorage.getItem("user") || "null")
            : null,
      }),
    logout: () => set({ isLoggedIn: false, userData: null }),
    setRole: (role) =>
      set((state) => ({
        userData: state.userData ? { ...state.userData, role } : null,
      })),
    setProfilePicture: (profilePicture) =>
      set((state) => {
        const updatedUserData = state.userData
          ? { ...state.userData, profilePicture }
          : null;

        // Update localStorage
        if (typeof window !== "undefined" && updatedUserData) {
          localStorage.setItem("user", JSON.stringify(updatedUserData));
        }

        return { userData: updatedUserData };
      }),
    setName: (name) =>
      set((state) => {
        const updatedUserData = state.userData
          ? { ...state.userData, name }
          : null;

        // Update localStorage
        if (typeof window !== "undefined" && updatedUserData) {
          localStorage.setItem("user", JSON.stringify(updatedUserData));
        }

        return { userData: updatedUserData };
      }),
    setEmail: (email) =>
      set((state) => {
        const updatedUserData = state.userData
          ? { ...state.userData, email }
          : null;

        // Update localStorage
        if (typeof window !== "undefined" && updatedUserData) {
          localStorage.setItem("user", JSON.stringify(updatedUserData));
        }

        return { userData: updatedUserData };
      }),
    setAge: (age) =>
      set((state) => {
        const updatedUserData = state.userData
          ? { ...state.userData, age }
          : null;

        // Update localStorage
        if (typeof window !== "undefined" && updatedUserData) {
          localStorage.setItem("user", JSON.stringify(updatedUserData));
        }

        return { userData: updatedUserData };
      }),
    setCreatedAt: (createdAt) =>
      set((state) => ({
        userData: state.userData ? { ...state.userData, createdAt } : null,
      })),
    setId: (id) =>
      set((state) => ({
        userData: state.userData ? { ...state.userData, id } : null,
      })),
    setToken: (token) =>
      set((state) => ({
        userData: state.userData ? { ...state.userData, token } : null,
      })),
    updateUserData: (updates) =>
      set((state) => {
        const updatedUserData = state.userData
          ? { ...state.userData, ...updates }
          : null;

        // Update localStorage
        if (typeof window !== "undefined" && updatedUserData) {
          localStorage.setItem("user", JSON.stringify(updatedUserData));
        }

        return { userData: updatedUserData };
      }),
  };
});

export default useAuthStore;
