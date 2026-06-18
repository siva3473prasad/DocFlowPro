import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Documents() {

  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {

      const token =
        localStorage.getItem("token");

      const res =
        await axios.get(
          "http://localhost:5000/api/documents",
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

      setDocuments(
        res.data.documents || []
      );

    } catch (error) {
      console.error(error);
    }
  };

  const filteredDocuments =
    documents.filter((doc) =>
      JSON.stringify(doc)
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  const downloadDocument = (id) => {

    const token =
      localStorage.getItem("token");

    window.open(
      `http://localhost:5000/api/documents/download/${id}?token=${token}`,
      "_blank"
    );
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
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "25px"
          }}
        >
          <div>
            <h1
              style={{
                color: "#002B5B",
                margin: 0
              }}
            >
              Document Repository
            </h1>

            <p
              style={{
                color: "#666",
                marginTop: "5px"
              }}
            >
              Manage all uploaded project documents
            </p>
          </div>

          <button
            onClick={() =>
              window.location.href =
                "/upload"
            }
            style={{
              background: "#002B5B",
              color: "white",
              border: "none",
              padding: "12px 22px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            + Upload Document
          </button>
        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            boxShadow:
              "0 5px 15px rgba(0,0,0,0.08)"
          }}
        >

          <input
            type="text"
            placeholder="Search documents..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              border:
                "1px solid #ddd",
              borderRadius: "8px",
              marginBottom: "20px"
            }}
          />

          <table
            width="100%"
            cellPadding="12"
            style={{
              borderCollapse:
                "collapse"
            }}
          >
            <thead>
              <tr
                style={{
                  background:
                    "#002B5B",
                  color: "white"
                }}
              >
                <th>ID</th>
                <th>Title</th>
                <th>File Name</th>
                <th>Project</th>
                <th>Size</th>
                <th>Uploaded</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {filteredDocuments.length === 0 ? (

                <tr>
                  <td
                    colSpan="7"
                    align="center"
                    style={{
                      padding: "30px"
                    }}
                  >
                    No Documents Found
                  </td>
                </tr>

              ) : (

                filteredDocuments.map(
                  (doc) => (

                    <tr
                      key={doc.id}
                      style={{
                        borderBottom:
                          "1px solid #eee"
                      }}
                    >
                      <td>{doc.id}</td>

                      <td>
                        {doc.title ||
                          "Untitled"}
                      </td>

                      <td>
                        {doc.file_name}
                      </td>

                      <td>
                        {doc.project_name ||
                          "-"}
                      </td>

                      <td>
                        {doc.file_size
                          ? (
                              doc.file_size /
                              1024
                            ).toFixed(2) +
                            " KB"
                          : "-"}
                      </td>

                      <td>
                        {doc.uploaded_at
                          ? new Date(
                              doc.uploaded_at
                            ).toLocaleDateString()
                          : "-"}
                      </td>

                      <td>
                        <button
                          onClick={() =>
                            downloadDocument(
                              doc.id
                            )
                          }
                          style={{
                            background:
                              "#198754",
                            color: "white",
                            border: "none",
                            padding:
                              "8px 14px",
                            borderRadius:
                              "6px",
                            cursor:
                              "pointer"
                          }}
                        >
                          Download
                        </button>
                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default Documents;