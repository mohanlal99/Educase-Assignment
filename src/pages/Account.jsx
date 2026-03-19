const PAGE_BG = "#F7F8F9";
const PRIMARY = "#6C25FF";

export const Account = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "375px",
          minHeight: "100vh",
          background: PAGE_BG,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            background: "#fff",
            padding: "16px 20px",
            fontSize: "16px",
            fontWeight: "600",
            color: "#1D2226",
          }}
      className="shadow-b-md"

        >
          Account Settings
        </div>

        <div
          style={{
            padding: "20px",
            borderBottom: "1.5px dashed #D1D5DB",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginBottom: "16px",
            }}
          >
            <div style={{ position: "relative", flexShrink: 0 }}>
              <img
                src="/Ellipse.png"
                alt="profile"
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  display: "block",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  bottom: "0px",
                  right: "0px",
                  width: "20px",
                  height: "20px",
                  background: PRIMARY,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid #fff",
                }}
              >
                <img src="./Group.svg" alt="" />
              </div>
            </div>

            <div>
              <p
                style={{
                  fontSize: "15px",
                  fontWeight: "600",
                  color: "#1D2226",
                  margin: "0 0 2px",
                }}
              >
                Marry Doe
              </p>
              <p style={{ fontSize: "13px", color: "#6B7280", margin: 0 }}>
                Marry@Gmail.Com
              </p>
            </div>
          </div>

          <p
            style={{
              fontSize: "13px",
              color: "#6B7280",
              lineHeight: "1.6",
              margin: 0,
            }}
          >
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </p>
        </div>

        <div
          style={{
            padding: "0 0 0 0",
            borderBottom: "1.5px dashed #D1D5DB",
            marginTop: "auto",
          }}
        />
      </div>
    </div>
  );
};

export default Account;
