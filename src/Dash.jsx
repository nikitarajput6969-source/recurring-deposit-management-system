import React, { useContext, useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Table, Form, Modal } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { UserContext } from "./AuthContext";
import axios from "axios";

export default function Dash() {
  const { user } = useContext(UserContext);

  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [totalCredit, setTotalCredit] = useState(0);
  const [totalDebit, setTotalDebit] = useState(0);

  // Key to force refresh the table component
  const [refreshKey, setRefreshKey] = useState(0);

  // ✅ 1. Fetch Current Balance
  const fetchBalance = async () => {
    try {
      const res = await axios.get(
        `https://codingshika.com/APP/EXP/opbal_list.php?uid=${user.id}&t=${new Date().getTime()}`
      );
      const balData = res.data?.posts?.post?.[0]?.OPBAL || 0;
      setBalance(balData);
    } catch (err) {
      console.error("Error fetching balance:", err);
    }
  };

  // ✅ 2. Fetch Transaction History
  const fetchTransactions = async () => {
    try {
      const res = await axios.get(
        `https://codingshika.com/APP/EXP/transaction_list.php?uid=${user.id}&t=${new Date().getTime()}`
      );

      const list = res?.data?.posts?.post || [];
      setTransactions([...list]); // Using spread to ensure a new reference for React

      // Calculate Totals
      const creditSum = list.reduce((sum, item) => sum + Number(item.CREDIT || 0), 0);
      setTotalCredit(creditSum);

      const debitSum = list.reduce((sum, item) => sum + Number(item.DEBIT || 0), 0);
      setTotalDebit(debitSum);
    } catch (err) {
      console.error("Error fetching transactions:", err);
    }
  };

  // ✅ 3. Master Refresh Function
  const handleRefresh = async () => {
    await fetchTransactions();
    await fetchBalance();
    setRefreshKey((prev) => prev + 1); // Increment key to force table update
  };

  // ---------------- CREDIT MODAL LOGIC ----------------
  const [showCreditModal, setShowCreditModal] = useState(false);
  const [creditAmount, setCreditAmount] = useState(0);
  const [creditDate, setCreditDate] = useState("");
  const [creditNote, setCreditNote] = useState("");

  const handleAddCredit = async () => {
    try {
      await axios.post(
        `https://codingshika.com/APP/EXP/insert_credit.php?date=${creditDate}&note=${creditNote}&credit=${creditAmount}&uid=${user.id}`
      );
      alert("Credit added successfully!");
      setShowCreditModal(false);
      // Wait 1 second for DB to process, then refresh
      setTimeout(handleRefresh, 1000);
    } catch (err) {
      alert("Failed to add credit.");
    }
  };

  // ---------------- DEBIT MODAL LOGIC ----------------
  const [showDebitModal, setShowDebitModal] = useState(false);
  const [debitAmount, setDebitAmount] = useState(0);
  const [debitDate, setDebitDate] = useState("");
  const [debitNote, setDebitNote] = useState("");

  const handleAddDebit = async () => {
    try {
      await axios.post(
        `https://codingshika.com/APP/EXP/insert_debit.php?date=${debitDate}&note=${debitNote}&debit=${debitAmount}&uid=${user.id}`
      );
      alert("Debit added successfully!");
      setShowDebitModal(false);
      // Wait 1 second for DB to process, then refresh
      setTimeout(handleRefresh, 1000);
    } catch (err) {
      alert("Failed to add debit.");
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchTransactions();
      fetchBalance();
    }
  }, [user?.id]);

  return (
    <Container
      fluid
      className="py-5 px-4"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
      }}
    >
      <h1 className="text-center text-white mb-5">📒 Daily Transaction Manager</h1>

      <Row className="mb-4">
        <Col md={4} className="mb-3">
          <Card className="p-4 text-white bg-primary shadow border-0">
            <h5>Available Balance</h5>
            <h2>₹ {balance}</h2>
          </Card>
        </Col>

        <Col md={4} className="mb-3">
          <Card className="p-4 text-white bg-success text-center shadow border-0">
            <h3>Total Credit</h3>
            <h1>₹ {totalCredit}</h1>
            <Button variant="light" className="mt-2 fw-bold" onClick={() => setShowCreditModal(true)}>
              + Add Credit
            </Button>
          </Card>
        </Col>

        <Col md={4} className="mb-3">
          <Card className="p-4 text-white bg-danger text-center shadow border-0">
            <h3>Total Debit</h3>
            <h1>₹ {totalDebit}</h1>
            <Button variant="light" className="mt-2 fw-bold" onClick={() => setShowDebitModal(true)}>
              - Add Debit
            </Button>
          </Card>
        </Col>
      </Row>

      <Card className="shadow border-0">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="mb-0">Transaction History</h3>
            <Button variant="outline-primary" onClick={handleRefresh}>
              🔄 Refresh History
            </Button>
          </div>

          <Table key={refreshKey} striped bordered hover responsive>
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>User ID</th>
                <th>Date</th>
                <th>Note</th>
                <th>Debit (₹)</th>
                <th>Credit (₹)</th>
                <th>Running Balance</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length > 0 ? (
                transactions.map((item) => (
                  <tr key={item.T_ID}>
                    <td>{item.T_ID}</td>
                    <td>{item.U_ID}</td>
                    <td>{item.DATE}</td>
                    <td>{item.NOTE}</td>
                    <td className="text-danger fw-bold">{item.DEBIT}</td>
                    <td className="text-success fw-bold">{item.CREDIT}</td>
                    <td>₹ {item.CLBAL}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">
                    No transactions found. Try refreshing.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* --- ADD CREDIT MODAL --- */}
      <Modal show={showCreditModal} onHide={() => setShowCreditModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Credit Transaction</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Amount (₹)</Form.Label>
            <Form.Control type="number" placeholder="Enter amount" onChange={(e) => setCreditAmount(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control type="date" onChange={(e) => setCreditDate(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Note</Form.Label>
            <Form.Control type="text" placeholder="e.g. Salary, Loan Repayment" onChange={(e) => setCreditNote(e.target.value)} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCreditModal(false)}>Cancel</Button>
          <Button variant="success" onClick={handleAddCredit}>Save Credit</Button>
        </Modal.Footer>
      </Modal>

      {/* --- ADD DEBIT MODAL --- */}
      <Modal show={showDebitModal} onHide={() => setShowDebitModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Debit Transaction</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Amount (₹)</Form.Label>
            <Form.Control type="number" placeholder="Enter amount" onChange={(e) => setDebitAmount(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control type="date" onChange={(e) => setDebitDate(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Note</Form.Label>
            <Form.Control type="text" placeholder="e.g. Rent, Grocery" onChange={(e) => setDebitNote(e.target.value)} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDebitModal(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleAddDebit}>Save Debit</Button>
        </Modal.Footer>
      </Modal>

    </Container>
  );
}