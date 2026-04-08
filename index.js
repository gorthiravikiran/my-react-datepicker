/* eslint-disable react/no-direct-mutation-state */
import React from 'react';
import moment from 'moment';
import './myreactdatepicker.scss';
import CalendarDates from './CalenderDates';
import CalendarYears from './CalenderYears';
import CalendarNav from './CalendarNav';
import CalendarMonths from './CalenderMonths';

export default class MyReactDatePicker extends React.Component {
  constructor(props) {
    super(props);
    let date = new Date();
    let maxDate = '';
    if (this.props.disableAfterDates) {
      if (this.props.maxDate !== undefined) {
        maxDate = moment(this.props.maxDate).format('MM/DD/Y');
      }
    }
    let startDate = '';
    if (this.props.startDate === undefined) {
      startDate = moment().format('MM/DD/Y');
    } else {
      startDate = this.props.startDate;
    }
    this.state = {
      month: moment(),
      year: date.year,
      firstYear: date.year,
      showCalendarTable: true,
      showMonthTable: false,
      showYearNav: false,
      allmonths: moment.months(),
      startDate: startDate,
      endDate: this.props.endDate,
      selected: moment().date,
      dateObject: moment(),
      maxDate: maxDate
    };
    var newDateObject;
    if (this.props.disablePreviousDates) {
      if (this.props.endDate !== undefined) {
        newDateObject = moment(this.props.endDate).clone();
        this.updDateObject(newDateObject);
      } else {
        if (this.props.startDate !== undefined) {
          newDateObject = moment(this.props.startDate).clone();
          this.updDateObject(newDateObject);
        }
      }
    } else {
      if (this.props.startDate !== undefined) {
        newDateObject = moment(this.props.startDate).clone();
        this.updDateObject(newDateObject);
      } else {
        this.state.dateObject = moment();
      }
    }
  }

  weekdayshort = moment.weekdaysShort();

  selectDate = date => {
    this.setState({
      selected: date
    });
    this.props.onChange(date);
    this.updDateObject(date);
  };
  daysInMonth = () => {
    return this.state.dateObject.daysInMonth();
  };
  year = () => {
    return this.state.dateObject.format('Y');
  };
  currentDay = () => {
    return this.state.dateObject.format('D');
  };
  firstDayOfMonth = () => {
    let dateObject = this.state.dateObject;
    let firstDay = moment(dateObject)
      .startOf('month')
      .format('d');
    return firstDay;
  };
  month = () => {
    return this.state.dateObject.format('MMMM');
  };
  showMonthsList = (e, month) => {
    this.setState({
      showMonthTable: true,
      showYearNav: false,
      showCalendarTable: false
    });
  };
  setMonth = month => {
    let monthNo = this.state.allmonths.indexOf(month);
    this.state.dateObject.set('month', monthNo);
    this.setState({
      showMonthTable: false,
      showCalendarTable: true
    });
  };
  toggleCanlendarTable() {
    this.setState({
      showMonthTable: false,
      showYearNav: false,
      showCalendarTable: true
    });
  }
  showYearsList = () => {
    this.setState({
      showYearNav: true,
      showMonthTable: false,
      showCalendarTable: false
    });
  };
  updDateObject = newDateObject => {
    this.state.dateObject = newDateObject;
    this.state.month = newDateObject;
    this.state.year = newDateObject.format('Y');
    this.toggleCanlendarTable();
  };
  setYear = year => {
    let newDateObject = this.state.dateObject.set('year', year);
    this.setState({
      dateObject: newDateObject,
      showMonthTable: false,
      showYearNav: false,
      showCalendarTable: true,
      firstYear: year,
      year: year
    });
  };

  renderWeeks() {
    var weeks = [],
      done = false,
      date = this.state.dateObject
        .clone()
        .startOf('month')
        .add('w' - 1)
        .day('Sunday'),
      monthIndex = date.month(),
      count = 0;

    while (!done) {
      weeks.push(
        <CalendarDates
          key={date.toString()}
          date={date.clone()}
          disablePreviousDates={this.props.disablePreviousDates}
          disableAfterDates={this.props.disableAfterDates}
          maxDate={this.state.maxDate}
          month={this.state.dateObject}
          selectDate={this.selectDate}
          startDate={this.props.startDate}
          endDate={this.props.endDate}
        />
      );
      date.add(1, 'w');
      done = count++ > 2 && monthIndex !== date.month();
      monthIndex = date.month();
    }
    return weeks;
  }

  showUpArrow = () => {
    let styleName = 'selector mask';
    if (this.props.selectorside !== undefined) {
      if (this.props.selectorside === 'right') {
        styleName += ' rightside';
      } else {
        styleName += ' leftside';
      }
    } else {
      styleName += ' leftside';
    }
    return styleName;
  };
  render() {
    let weekdayshortname = this.weekdayshort.map(day => {
      return <th key={day}>{day}</th>;
    });

    return (
      <div className="react-calendar">
        <div className={this.showUpArrow()} />
        <div className="component">
          <div className="calendar">
            <CalendarNav
              startDate={this.props.startDate}
              endDate={this.props.endDate}
              dateObject={this.state.dateObject}
              updDateObject={this.updDateObject}
              disablePreviousDates={this.props.disablePreviousDates}
              disableAfterDates={this.props.disableAfterDates}
              maxDate={this.state.maxDate}
              showMonthsList={this.showMonthsList}
              showYearsList={this.showYearsList}
              month={this.month()}
              year={this.year()}
              data={moment.months()}
            />
            <div className="calendar-date">
              {this.state.showYearNav && (
                <CalendarYears
                  dateObject={moment()}
                  year={this.year()}
                  setYear={this.setYear}
                  endDate={this.props.endDate}
                  startDate={this.props.startDate}
                  disablePreviousDates={this.props.disablePreviousDates}
                  disableAfterDates={this.props.disableAfterDates}
                  maxDate={this.state.maxDate}
                />
              )}
              {this.state.showMonthTable && (
                <CalendarMonths
                  data={moment.months()}
                  month={this.month()}
                  dateObject={this.state.dateObject}
                  setMonth={this.setMonth}
                  endDate={this.props.endDate}
                  startDate={this.props.startDate}
                  disablePreviousDates={this.props.disablePreviousDates}
                  disableAfterDates={this.props.disableAfterDates}
                  maxDate={this.state.maxDate}
                />
              )}
            </div>

            {this.state.showCalendarTable && (
              <div className="calendar-date">
                <table className="calendar-day">
                  <thead>
                    <tr>{weekdayshortname}</tr>
                  </thead>
                  <tbody>{this.renderWeeks()}</tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}
