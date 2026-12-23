// paste in index.js as it is 
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

const education = [
  { id: 1, name: 'National Public School', place: 'Bengaluru', degree: '10th', grade: 'A+' },
  { id: 2, name: 'Indian Institute of Science', place: 'Bengaluru', degree: 'under grade', grade: '9.8' },
];

const ResumeHeader = () => <h1>Resume Details</h1>;

const PersonInfo = () => (
  <div>
    <div>Name : <p>Divyansh Pankaj Mishra</p></div><br />
    <div>Address : <p>Jaipur</p></div><br />
    <div>Phone No : <p>1234567890</p></div><br />
    <div>email id : <p>divyansh@gmail.com</p></div>
    <hr></hr>
    <h4>Education Details</h4>
  </div>
);

class EdRow extends React.Component {
  render() {
    const { id, name, place, degree, grade } = this.props;
    return <tr><td>{id}</td><td>{name}</td><td>{place}</td><td>{degree}</td><td>{grade}</td></tr>;
  }
}

class Education extends React.Component {
  render() {
    return (
      <table>
        <thead><tr><th>id</th><th>name</th><th>place</th><th>education</th><th>grade</th></tr></thead>
        <tbody>{education.map(e => <EdRow key={e.id} {...e} />)}</tbody>
      </table>
    );
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <>
    <ResumeHeader />
    <PersonInfo />
    <Education />
  </>
);