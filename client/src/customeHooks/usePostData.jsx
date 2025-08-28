import axios from 'axios'

function usePost(url, data) {
  const postData = async () => {
    const token = localStorage.getItem("token") || ""
    console.log("token from usePost", token)

    try {
      const res = await axios.post(url, data, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      return res.data
    } catch (error) {
      console.error("Error in post", error.response?.data || error.message)
      alert(error.response?.data?.message || "An error occurred");
      throw error
    }
  }

  return postData
}

export default usePost
