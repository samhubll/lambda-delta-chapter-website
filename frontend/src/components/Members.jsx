import React, { useEffect, useState } from 'react';
import '../styles/members.css';
import Footer from './Footer';

const Members = () => {
  const [data, setData] = useState([]);

  // Utility to parse committee codes
  const normalizeCommittees = (committeeString) => {
    if (!committeeString) return [];
    return committeeString.split(',').map((c) => c.trim().toUpperCase());
  };

  const inCommittee = (member, code) => {
    const committees = normalizeCommittees(member.committee);
    return committees.includes(code);
  };

  // Load the pre-generated JSON (converted from brother-info.xlsx at build time)
  useEffect(() => {
    fetch('/data/brother-info.json')
      .then((r) => r.json())
      .then((json) => setData(json))
      .catch((err) => console.error('Error loading member data:', err));
  }, []);

  // Group members by committee
  // Head Table is shown in officer rank order, regardless of spreadsheet row order
  const HEAD_TABLE_ORDER = ['consul', 'pro consul', 'annotator'];
  const headTableRank = (member) => {
    const positions = member.positions.map((p) => p.trim().toLowerCase());
    const ranks = HEAD_TABLE_ORDER.map((title, i) =>
      positions.includes(title) ? i : Infinity
    );
    return Math.min(...ranks);
  };
  const headTable = data
    .filter((m) => inCommittee(m, 'HT'))
    .sort((a, b) => headTableRank(a) - headTableRank(b));
  const executive = data.filter(
    (m) => inCommittee(m, 'EC') && !inCommittee(m, 'HT')
  );
  const outreach = data.filter(
    (m) => inCommittee(m, 'OC') && !inCommittee(m, 'HT')
  );
  const actives = data.filter(
    (m) =>
      !inCommittee(m, 'HT') && !inCommittee(m, 'EC') && !inCommittee(m, 'OC')
  );

  // Renders a table of members with optional hiding of Position(s) column
  const renderTable = (members, hidePositionsHeader = false) => (
    <div className="table-responsive">
      <table className="member-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>{hidePositionsHeader ? '' : 'Position(s)'}</th>
            <th>Class</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m, idx) => (
            <tr key={idx}>
              <td>{m.name}</td>
              <td>{hidePositionsHeader ? '' : m.positions.join(', ')}</td>
              <td>{m.grad}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="members-wrapper">
      <div className="members-page">
        <section className="list-section">
          <h2>Head Table</h2>
          {headTable.length ? renderTable(headTable) : <p>No members</p>}
        </section>

        <section className="list-section">
          <h2>Executive Committee</h2>
          {executive.length ? renderTable(executive) : <p>No members</p>}
        </section>

        <section className="list-section">
          <h2>Outreach Committee</h2>
          {outreach.length ? renderTable(outreach) : <p>No members</p>}
        </section>

        <section className="list-section">
          <h2>Actives</h2>
          {actives.length ? renderTable(actives, true) : <p>No members</p>}
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Members;
