import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function UploadDocument() {

  const [file, setFile] = useState(null);

  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [projectId, setProjectId] =
    useState("");

  const [projects, setProjects] =
    useState([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {

    try {

      const token =
        localStorage.getItem("token");

      const res =
        await axios.get(
          "http://localhost:5000/api/projects",
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

      setProjects(
        res.data.projects || []
      );

    } catch (error) {
      console.error(error);
    }

  };

  const uploadFile = async () => {

    if (!file) {
      alert("Please select a file");
      return;
    }

    try {

      const token =
        localStorage.getItem("token");

      const formData =
        new FormData();

      formData.append(
        "title",
        title
      );

      formData.append(
        "description",
        description
      );

      formData.append(
        "project_id",
        projectId
      );

      formData.append(
        "file",
        file
      );

      const response =
        await axios.post(
          "http://localhost:5000/api/documents/upload",
          formData,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
              "Content-Type":
                "multipart/form-data"
            }
          }
        );

      alert(
        response.data.message
      );

      setTitle("");
      setDescription("");
      setProjectId("");
      setFile(null);

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Upload Failed"
      );

    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "30px",
          background: "#F4F6F9",
          minHeight: "100vh"
        }}
      >
        <div
          style={{
            background: "white",
            maxWidth: "700px",
            margin: "0 auto",
            padding: "30px",
            borderRadius: "15px",
            boxShadow:
              "0 5px 15px rgba(0,0,0,0.1)"
          }}
        >

          <h1
            style={{
              color: "#002B5B",
              marginBottom: "25px"
            }}
          >
            Upload Document
          </h1>

          <input
            type="text"
            placeholder="Document Title"
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
            style={{
              ...inputStyle,
              height: "120px"
            }}
          />

          <select
            value={projectId}
            onChange={(e) =>
              setProjectId(
                e.target.value
              )
            }
            style={inputStyle}
          >
            <option value="">
              Select Project
            </option>

            {projects.map((p) => (
              <option
                key={p.id}
                value={p.id}
              >
                {p.project_name}
              </option>
            ))}
          </select>

          <input
            type="file"
            onChange={(e) =>
              setFile(
                e.target.files[0]
              )
            }
            style={{
              marginBottom: "20px"
            }}
          />

          <br />

          <button
            onClick={uploadFile}
            style={{
              background: "#002B5B",
              color: "white",
              border: "none",
              padding:
                "12px 25px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            Upload Document
          </button>

        </div>
      </div>
    </>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  boxSizing: "border-box"
};

export default UploadDocument;