import React, { use, useEffect, useState } from "react";
import HobbyTable from "./HobbyTable";
import axios from "axios";
import { createProgress } from "../../components/apis/allApis";
import usePost from "../../customeHooks/usePostData";
import { el } from "date-fns/locale";




const HobbyList = ({data, fetchData}) => {
 
   

  const handleDelete =  async (id) => {
    try {
        const response = await axios.delete(`/habits/delete/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
          }
        });
        fetchData();
    } catch (error) {
      
      console.error("Error deleting hobby:", error.response?.data || error.message);
    }
  };

  const handleUpdate = async (hobby) => {
    try {
        const response = await axios.put(`/habits/update/${hobby._id}`, hobby, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
          }
        });
        fetchData();

    } catch (error) {
      console.error("Error updating hobby:", error.response?.data || error.message);
      
    }
  };

  const handleProgress = async (progress) => {
    console.log("Progress data to be sent:", progress);
    const postData = usePost(createProgress, progress );

     const response = await postData(createProgress, progress);
     const data = await response;

    console.log("Progress data to be sent:", data);
  }

  // useEffect(() => {
  //   fetchData();
  // }, [ handleDelete, handleUpdate]);

  return (
    <div className="p-5 ">
      <HobbyTable hobbies={data?.getHobby} onDelete={handleDelete} onUpdate={handleUpdate} onProgress={handleProgress} />
    </div>
  );
};

export default HobbyList;
