
import React, { useState } from "react";
import moment from "moment";
import {
  Calendar,
  momentLocalizer
} from "react-big-calendar";

import "react-big-calendar/lib/css/react-big-calendar.css";
import "./../styles/App.css";

const localizer = momentLocalizer(moment);

const App = () => {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState("all");

  const [showPopup, setShowPopup] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");

  const today = moment().startOf("day");

  const getEventType = (event) => {
    return moment(event.start).isBefore(today)
      ? "past"
      : "upcoming";
  };

  const filteredEvents = events.filter(event => {
    if (filter === "all") return true;
    return getEventType(event) === filter;
  });

  const openCreatePopup = (slotInfo) => {
    setSelectedEvent(null);
    setSelectedDate(slotInfo.start);
    setTitle("");
    setLocation("");
    setShowPopup(true);
  };

  const openEditPopup = (event) => {
    setSelectedEvent(event);
    setSelectedDate(event.start);
    setTitle(event.title);
    setLocation(event.location || "");
    setShowPopup(true);
  };

  const saveEvent = () => {
    if (!title.trim() || !location.trim()) {
      alert("Please enter event title and location");
      return;
    }

    if (selectedEvent) {
      setEvents(prev =>
        prev.map(event =>
          event.id === selectedEvent.id
            ? {
                ...event,
                title,
                location
              }
            : event
        )
      );
    } else {
      const start = new Date(selectedDate);

      setEvents(prev => [
        ...prev,
        {
          id: Date.now(),
          title,
          location,
          start,
          end: moment(start).add(1, "hour").toDate()
        }
      ]);
    }

    closePopup();
  };

  const deleteEvent = () => {
    setEvents(prev =>
      prev.filter(event => event.id !== selectedEvent.id)
    );

    closePopup();
  };

  const closePopup = () => {
    setShowPopup(false);
    setSelectedEvent(null);
    setSelectedDate(null);
    setTitle("");
    setLocation("");
  };

  const eventStyleGetter = (event) => {
    const type = getEventType(event);

    return {
      style: {
        backgroundColor:
          type === "past"
            ? "rgb(222, 105, 135)"
            : "rgb(140, 189, 76)",
        borderRadius: "5px",
        color: "white",
        border: "none"
      }
    };
  };

  return (
    <div className="App">
      <h1>Event Tracker Calendar</h1>

      <div className="filter-container">
        <button
          className="btn"
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          className="btn"
          onClick={() => setFilter("past")}
        >
          Past
        </button>

        <button
          className="btn"
          onClick={() => setFilter("upcoming")}
        >
          Upcoming
        </button>
      </div>

      <button
        className="btn create-btn"
        onClick={() => openCreatePopup({
          start: new Date()
        })}
      >
        Create Event
      </button>

      <div className="calendar-container">
        <Calendar
          localizer={localizer}
          events={filteredEvents}
          startAccessor="start"
          endAccessor="end"
          titleAccessor="title"
          selectable
          onSelectSlot={openCreatePopup}
          onSelectEvent={openEditPopup}
          eventPropGetter={eventStyleGetter}
          style={{ height: 600 }}
          popup
        />
      </div>

      {showPopup && (
        <div className="popup-overlay">
          <div className="mm-popup__box">
            <h2>
              {selectedEvent ? "Edit Event" : "Create Event"}
            </h2>

            <div className="popup-content">
              <input
                type="text"
                placeholder="Event Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />

              <input
                type="text"
                placeholder="Event Location"
                value={location}
                onChange={e => setLocation(e.target.value)}
              />

              {selectedDate && (
                <p>
                  Date: {moment(selectedDate).format("DD-MM-YYYY")}
                </p>
              )}
            </div>

            <div className="mm-popup__box__footer">
              <div className="mm-popup__box__footer__right-space">
                {!selectedEvent && (
                  <button
                    className="mm-popup__btn"
                    onClick={saveEvent}
                  >
                    Save
                  </button>
                )}

                {selectedEvent && (
                  <>
                    <button
                      className="mm-popup__btn--info"
                      onClick={saveEvent}
                    >
                      Save
                    </button>

                    <button
                      className="mm-popup__btn--danger"
                      onClick={deleteEvent}
                    >
                      Delete
                    </button>
                  </>
                )}

                <button
                  className="mm-popup__btn"
                  onClick={closePopup}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
