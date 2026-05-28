import React, { useState, useContext } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const [uname, setName] = useState("");
  const [id, setId] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const [mo, setMob] = useState("");

  const mob = (e) => {
    setMob(e.target.value);
  };

  const getmob = () => {
    if(mo==0){
      alert("Enter the number")
    }else{
      axios.post("https://codingshika.com/APP/EXP/user_login.php?mobile=" + mo)
      .then((res) => {
        console.log(res.data);

        if (res.data.posts.status === "200") {
          const userId = res.data.posts.id;
          const userName = res.data.posts.name;
          setUser({
            id: userId,
            uname: userName,
          });

          alert("Login Success ✅");
          navigate("/dashboard");
        } else {
          alert("Mobile Not Found ❌");
        }
      })
      .catch((err) => {
        console.log(err);
      });
    }
  };

  const [ph, setMobile] = useState("");
  const [name, setnm] = useState("");
  const [Opn, setOp] = useState(0);

  const mobile = (e) => {
    setMobile(e.target.value);
  };

  const nm = (e) => {
    setnm(e.target.value);
  };

  const opn = (e) => {
    setOp(e.target.value);
  };

  const save = () => {
    console.log(ph + name + Opn);
    axios
      .post(
        "https://codingshika.com/APP/EXP/add_user.php?uname=" +
          name +
          "&mobile=" +
          ph +
          "&opbal=" +
          opn
      )
      .then((res) => {
        if (res.data.posts.status === "200") {
          alert("Sign Up Successfull");
          setShowPopup(false);
        } else {
          alert("Server Error");
        }
      });
  };

  return (
    <>
  <div
    style={{
      minHeight: "100vh",
      background:
        "linear-gradient(135deg, #0f172a 0%, #cdd0d8 50%, #d9dce3 100%)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      flexDirection: "column",
    }}
  >
    <h1
  className="text-center text-white fw-bold mb-4"
  style={{
    fontSize: "42px",
    letterSpacing: "1px",
    textTransform: "uppercase",
    animation: "slideFade 1.2s ease-in-out",
  }}
>
   <i className="bi bi-journal-text me-2"></i>

  </h1>

    <div
      style={{
        width: "100%",
        maxWidth: "420px",
        padding: "35px",
        borderRadius: "25px",
        background: "rgba(255,255,255,0.15)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        border: "1px solid rgba(255,255,255,0.2)",
        textAlign: "center",
        color: "white",
      }}
    >
      <h2 className="fw-bold mb-3">
        <i className="bi bi-bank2 me-2"></i>
        Login Account
      </h2>
      <p>Mobile Number</p>

      <Form.Control
        type="text"
        onChange={mob}
        placeholder="Enter mobile number"
        className="mb-4 py-3 rounded-3 shadow-sm border-0"
        style={{
          background: "rgba(255,255,255,0.95)",
          fontSize: "16px",
        }}
      />

      <Button
        onClick={getmob}
        className="w-100 py-3 fw-bold border-0 mb-3"
        style={{
          borderRadius: "12px",
          background: "linear-gradient(90deg,#22c55e,#16a34a)",
          boxShadow: "0 4px 15px rgba(34,197,94,0.4)",
          fontSize: "17px",
        }}
      >
        <i className="bi bi-shield-lock-fill me-2"></i>
        Login
      </Button>

      <Button 
       size="lg"
       className="rounded-pill px-4 py-2 fw-bold"
       variant="light"
       onClick={() => setShowPopup(true)}
       >
        <i className="bi bi-person-plus-fill me-2"></i>
        Create Account
      </Button>
    </div>
  </div>

  {/* Modal */}
  <Modal show={showPopup} onHide={() => setShowPopup(false)} centered>
    <Modal.Header
      closeButton
      className="border-0 text-white"
      style={{
        background: "linear-gradient(135deg, #198754, #20c997)",
        borderTopLeftRadius: "12px",
        borderTopRightRadius: "12px",
      }}
    >
      <Modal.Title>
        <i className="bi bi-person-plus-fill me-2"></i>
        Create New Account
      </Modal.Title>
    </Modal.Header>

    <Modal.Body className="p-4 bg-light">
      <Form>
        <Form.Group className="mb-4">
          <Form.Label className="fw-semibold">
            <i className="bi bi-phone-fill me-2 text-success"></i>
            Mobile Number
          </Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter mobile number"
            onChange={mobile}
            className="py-2 rounded-3 shadow-sm"
          />
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label className="fw-semibold">
            <i className="bi bi-person-fill me-2 text-primary"></i>
            Full Name
          </Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter your name"
            onChange={nm}
            className="py-2 rounded-3 shadow-sm"
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label className="fw-semibold">
            <i className="bi bi-cash-coin me-2 text-warning"></i>
            Opening Balance
          </Form.Label>
          <Form.Control
            type="number"
            placeholder="Opening balance"
            onChange={opn}
            className="py-2 rounded-3 shadow-sm"
          />
        </Form.Group>
      </Form>
    </Modal.Body>

    <Modal.Footer className="border-0 bg-light px-4 pb-4">
      <Button
        variant="outline-secondary"
        onClick={() => setShowPopup(false)}
        className="rounded-pill px-4"
      >
        <i className="bi bi-x-circle me-2"></i>
        Close
      </Button>

      <Button
        variant="success"
        onClick={save}
        className="rounded-pill px-4 shadow"
      >
        <i className="bi bi-bank2 me-2"></i>
        Open Account
      </Button>
    </Modal.Footer>
  </Modal>
</>
  );
}