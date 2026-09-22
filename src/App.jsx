import {
  profile,
  currentResearch,
  experience,
  education,
  publications,
  skills,
} from './data/profile.js'

function TimelineEntry({ role, org, date, points }) {
  return (
    <div className="entry">
      <p>
        <b>{role}</b>, {org}
        <span className="date">{date}</span>
      </p>
      <div className="clear" />
      <ul>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  )
}

export default function App() {
  return (
    <div className="container">
      <h1>{profile.name}</h1>
      <div className="subtitle">{profile.title}</div>

      <div className="contact">
        {profile.email} | {profile.phone} <br />
        {profile.location}
      </div>

      <h2>Research Interests</h2>
      <p>{profile.researchInterests}</p>

      <h2>Current Research</h2>
      {currentResearch.map((entry) => (
        <TimelineEntry key={entry.role} {...entry} />
      ))}

      <h2>Selected Research Experience</h2>
      {experience.map((entry) => (
        <TimelineEntry key={entry.role} {...entry} />
      ))}

      <h2>Education</h2>
      {education.map((entry) => (
        <p key={entry.degree}>
          <b>{entry.degree}</b>
          <br />
          {entry.school} ({entry.date})
        </p>
      ))}

      <h2>Publications &amp; Presentations</h2>
      <ul>
        {publications.map((pub) => (
          <li key={pub}>{pub}</li>
        ))}
      </ul>

      <h2>Technical Skills</h2>
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </div>
  )
}
