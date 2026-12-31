import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Navbar from '../components/site-navigation';
import Footer from '../components/footer';
import './classes-page.css';
import EnrollmentBanner from '../components/enrollment-banner';

const classSchedule = [
  {
    day: 'Monday',
    classes: [
      ['4:00–5:00', 'Private lesson'],
      ['5:00–5:30', 'Baby Ballet and Tap'],
      ['5:30–6:15', 'Private lesson'],
      ['6:15–7:00', 'Private lesson'],
    ],
  },
  {
    day: 'Tuesday',
    classes: [
      ['5:45–6:30', 'Technique and Flexibility'],
      ['6:30–7:30', 'Elite Competition Team'],
    ],
  },
  {
    day: 'Wednesday',
    classes: [
      ['5:00–6:00', 'Junior Competition Team'],
      ['6:00–7:00', 'Teen Competition Team'],
      ['7:00–7:45', 'Private lesson'],
    ],
  },
  {
    day: 'Thursday',
    classes: [
      ['3:30–4:30', 'Private lesson'],
      ['4:30–5:00', 'Baby Competition Team'],
      ['5:00–5:30', 'Private lesson'],
      ['5:30–6:30', 'Private lesson'],
      ['6:30–7:00', 'Private lesson'],
    ],
  },
  { day: 'Friday', classes: [] },
  { day: 'Saturday', classes: [] },
  { day: 'Sunday', classes: [] },
];

const slotMinutes = (time, day) => {
  const [hour, minute] = time.split(':').map(Number);
  const isAfternoon = day === 'Saturday' ? hour > 12 || (hour >= 1 && hour <= 3) : true;
  const normalizedHour = hour === 12 ? 12 : isAfternoon ? hour + 12 : hour;
  return normalizedHour * 60 + minute;
};

const displayTimeRange = (range, day) => {
  const [start, end] = range.split('–');
  if (day !== 'Saturday') return `${start}–${end} pm`;
  const format = (value) => {
    const [hour] = value.split(':');
    const suffix = Number(hour) === 11 ? 'am' : 'pm';
    return `${value} ${suffix}`;
  };
  return `${format(start)}–${format(end)}`;
};

const ClassesPage = (props) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const currentParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const currentDay = currentParts.find((part) => part.type === 'weekday')?.value;
  const currentHour = Number(currentParts.find((part) => part.type === 'hour')?.value || 0);
  const currentMinute = Number(currentParts.find((part) => part.type === 'minute')?.value || 0);
  const currentTime = currentHour * 60 + currentMinute;
  const currentClass = classSchedule.flatMap(({ day, classes }) =>
    classes.map(([time, name, status]) => ({ day, time, name, status }))
  ).find(({ day, time, status }) => {
    const [start, end] = time.split('–');
    return status !== 'available' && currentDay === day && currentTime >= slotMinutes(start, day) && currentTime < slotMinutes(end, day);
  });

  return (
    <div className="classes-page-container">
      <Helmet>
        <title>Classes &amp; Timetable | Harmony Steps</title>
        <meta name="description" content="View the weekly Harmony Steps dance, cheer and musical theatre timetable, including private lesson availability." />
        <meta property="og:title" content="Classes &amp; Timetable | Harmony Steps" />
        <meta property="og:description" content="View the weekly Harmony Steps class timetable and private lesson availability." />
      </Helmet>

      <Navbar rootClassName="navbar-root-class-name3" />
      <main className="classes-page-content">
        <section className="classes-timetable" aria-labelledby="classes-timetable-title">
          <div className="classes-timetable-intro studio-page-heading">
            <p className="classes-timetable-eyebrow studio-page-eyebrow">Find your time to dance</p>
            <h1 id="classes-timetable-title" className="studio-page-title">Weekly timetable</h1>
            <p className="studio-page-description">Explore our weekly classes and private lesson availability.</p>
          </div>
          <aside className={'classes-current-card' + (currentClass ? ' classes-current-card-active' : '')} aria-live="polite" aria-atomic="true">
            <div className="classes-current-indicator" aria-hidden="true">
              <span className={'classes-live-dot' + (currentClass ? ' classes-live-dot-active' : '')} />
            </div>
            <div className="classes-current-copy">
              <p className="classes-current-label">{currentClass ? 'Happening now' : 'Current class'}</p>
              <h2>{currentClass ? currentClass.name : 'No class in session'}</h2>
              <p className="classes-current-detail">
                {currentClass
                  ? `${currentClass.day} · ${displayTimeRange(currentClass.time, currentClass.day)}`
                  : 'Live timetable status, updated using Eastbourne local time.'}
              </p>
            </div>
            <span className="classes-current-live-tag"><span aria-hidden="true">●</span> Live</span>
          </aside>
          <div className="classes-timetable-grid">
            {classSchedule.map(({ day, classes }) => (
              <section className="classes-day" key={day} aria-labelledby={`classes-day-${day.toLowerCase()}`}>
                <h3 id={`classes-day-${day.toLowerCase()}`}>{day}</h3>
                <ul>
                  {classes.length === 0 && <li className="classes-no-classes">No classes</li>}
                  {classes.map(([time, name, status]) => {
                    const [start, end] = time.split('–');
                    const isCurrent = status !== 'available' && currentDay === day && currentTime >= slotMinutes(start, day) && currentTime < slotMinutes(end, day);
                    const slotClass = 'class-slot' + (status === 'available' ? ' class-slot-available' : '') + (isCurrent ? ' class-slot-current' : '');
                    const prefilledLesson = encodeURIComponent(day + ' ' + displayTimeRange(time, day));
                    return (
                      <li className={slotClass} key={`${time}-${name}`}>
                        <time>{displayTimeRange(time, day)}</time>
                        {status === 'available' ? (
                          <Link className="class-slot-contact" to={`/contact-page?lesson=${prefilledLesson}`}>
                            <span>{name}</span><span aria-hidden="true">↗</span>
                          </Link>
                        ) : (
                          <span className="class-slot-name">{name}</span>
                        )}
                        {isCurrent && <span className="class-slot-live">Happening now</span>}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <EnrollmentBanner />
      </main>
      <Footer rootClassName="footer-root-class-name3" />
    </div>
  );
};

export default ClassesPage;
