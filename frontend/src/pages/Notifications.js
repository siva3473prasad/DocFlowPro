
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Notifications() {

  const [notifications,
    setNotifications] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications =
    async () => {

      try {

        const token =
          localStorage.getItem("token");

        const res =
          await axios.get(
            "http://localhost:5000/api/notifications",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`
              }
            }
          );

        setNotifications(
          res.data.notifications || []
        );

      } catch (error) {

        console.error(error);

      }
    };

  const markAllRead = () => {

    const updated =
      notifications.map((n) => ({
        ...n,
        read: true
      }));

    setNotifications(updated);

    alert(
      "All notifications marked as read"
    );
  };

  const filteredNotifications =
    notifications.filter((n) =>
      JSON.stringify(n)
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  const unreadCount =
    notifications.filter(
      n => !n.read
    ).length;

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
            background:
              "linear-gradient(135deg,#002B5B,#004A99)",
            color: "white",
            padding: "25px",
            borderRadius: "15px",
            marginBottom: "25px"
          }}
        >
          <h1
            style={{
              margin: 0
            }}
          >
            Notification Center
          </h1>

          <p>
            Approval updates,
            workflow alerts,
            project activities
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginBottom: "25px"
          }}
        >

          <StatCard
            title="Total Notifications"
            value={
              notifications.length
            }
            color="#1565C0"
          />

          <StatCard
            title="Unread"
            value={unreadCount}
            color="#D32F2F"
          />

          <StatCard
            title="Read"
            value={
              notifications.length -
              unreadCount
            }
            color="#2E7D32"
          />

        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "20px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.08)"
          }}
        >

          <div
            style={{
              display: "flex",
              gap: "10px"
            }}
          >

            <input
              type="text"
              placeholder="Search Notifications..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              style={{
                flex: 1,
                padding: "12px",
                border:
                  "1px solid #ddd",
                borderRadius: "8px"
              }}
            />

            <button
              onClick={loadNotifications}
              style={buttonStyle}
            >
              Refresh
            </button>

            <button
              onClick={markAllRead}
              style={{
                ...buttonStyle,
                background:
                  "#2E7D32"
              }}
            >
              Mark All Read
            </button>

          </div>

        </div>

        {filteredNotifications
          .length === 0 ? (

          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow:
                "0 3px 10px rgba(0,0,0,0.08)"
            }}
          >
            No Notifications Found
          </div>

        ) : (

          filteredNotifications.map(
            (n) => (

              <div
                key={n.id}
                style={{
                  background:
                    n.read
                      ? "white"
                      : "#F0F8FF",

                  padding: "20px",

                  marginBottom:
                    "15px",

                  borderRadius:
                    "12px",

                  boxShadow:
                    "0 3px 10px rgba(0,0,0,0.08)",

                  borderLeft:
                    n.read
                      ? "6px solid #BDBDBD"
                      : "6px solid #002B5B"
                }}
              >

                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    alignItems:
                      "center"
                  }}
                >

                  <h3
                    style={{
                      margin: 0,
                      color:
                        "#002B5B"
                    }}
                  >
                    🔔 {n.title}
                  </h3>

                  <span
                    style={{
                      background:
                        n.read
                          ? "#ECEFF1"
                          : "#E8F5E9",

                      color:
                        n.read
                          ? "#666"
                          : "#2E7D32",

                      padding:
                        "4px 10px",

                      borderRadius:
                        "20px",

                      fontSize:
                        "12px",

                      fontWeight:
                        "bold"
                    }}
                  >
                    {n.read
                      ? "READ"
                      : "NEW"}
                  </span>

                </div>

                <p
                  style={{
                    marginTop:
                      "10px",
                    color:
                      "#444"
                  }}
                >
                  {n.message}
                </p>

                <div
                  style={{
                    marginTop:
                      "10px",
                    fontSize:
                      "12px",
                    color:
                      "#777"
                  }}
                >
                  {n.created_at
                    ? new Date(
                        n.created_at
                      ).toLocaleString()
                    : ""}
                </div>

              </div>

            )
          )

        )}

      </div>
    </>
  );
}

function StatCard({
  title,
  value,
  color
}) {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "15px",
        boxShadow:
          "0 4px 12px rgba(0,0,0,0.08)",
        borderTop:
          `5px solid ${color}`
      }}
    >
      <h3
        style={{
          color: "#666"
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          color: color,
          margin: 0
        }}
      >
        {value}
      </h1>
    </div>
  );
}

const buttonStyle = {
  background: "#002B5B",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: "8px",
  cursor: "pointer"
};

export default Notifications;
