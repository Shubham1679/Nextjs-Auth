"use client";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-hot-toast";

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState("nothing");

  const logout = async () => {
    const toastId = toast.loading("Logging out..."); //show loading toast
    try {
      await axios.get("/api/users/logout");
      toast.success("Logout successful", { id: toastId });
      router.push("/login");
      router.refresh();
    } catch (error: any) {
      console.log(error.message);
      toast.error(error?.response?.data?.message || "Something went wrong", {
        id: toastId,
      });
    }
  };

  const getUserDetails = async () => {
    const res = await axios.get("api/users/me");
    console.log(res.data);
    setData(res.data.data._id);
  };
  return (
    <div
      className="flex flex-col items-center 
        justify-center min-h-screen py-2"
    >
      <h1>Profile</h1>
      <hr />
      <p>Profile page</p>
      <h2 className="p-3 rounded bg-green-500 ">
        {data === "nothing" ? (
          "Nothing"
        ) : (
          <Link href={`/profile/${data}`}>{data}</Link>
        )}
      </h2>
      <hr />
      <button
        onClick={logout}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Logout
      </button>
      <hr />
      <button
        onClick={getUserDetails}
        className="bg-blue-500 hover:bg-green-800 text-white font-bold py-2 px-4 rounded"
      >
        GetUserDetails
      </button>
    </div>
  );
}
