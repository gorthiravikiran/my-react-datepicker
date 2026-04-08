import React from 'react';
import moment from 'moment';

export default class CalendarYears extends React.Component {
  constructor(props) {
    super(props);
    var currentDateObject;
    if (this.props.disablePreviousDates) {
      if (this.props.endDate !== undefined) {
        currentDateObject = moment(this.props.endDate).clone();
      } else {
        currentDateObject = this.props.dateObject;
      }
    } else {
      if (this.props.startDate !== undefined) {
        currentDateObject = moment(this.props.startDate).clone();
      } else {
        currentDateObject = this.props.dateObject;
      }
    }
    this.state = {
      dateObject: currentDateObject,
      year: currentDateObject.format('Y'),
      firstYear: currentDateObject.format('Y'),
      lastYear: currentDateObject.add(24, 'years').format('Y')
    };
  }

  getDates(startDate, stopDate2) {
    var dateArray = [];
    var currentDate = moment(startDate);
    var stopDate = moment(stopDate2);
    while (currentDate <= stopDate) {
      dateArray.push(moment(currentDate).format('YYYY'));
      currentDate = moment(currentDate).add(1, 'year');
    }
    if (dateArray.length > 25) {
      dateArray.splice('index', 1);
    }
    return dateArray;
  }
  showPrevNextYears = move => {
    var newFirstYear;
    move === 'prev'
      ? (newFirstYear = moment(this.state.firstYear).subtract(24, 'year'))
      : (newFirstYear = moment(this.state.firstYear).add(26, 'year'));
    this.setState({
      firstYear: newFirstYear.format('Y'),
      lastYear: newFirstYear.add(26, 'year').format('Y')
    });
  };
  handleYearClick = selectedYear => {
    if (!this.validateYearToDisable(selectedYear)) {
      this.props.setYear(selectedYear);
      this.setState({
        year: selectedYear
      });
    }
  };

  validateYearToDisable = year => {
    let disableBtn = false;
    if (this.props.disablePreviousDates) {
      let startDateObject = moment(this.props.startDate).clone();
      if (year < startDateObject.format('Y')) {
        disableBtn = true;
      }
      if (this.props.disableAfterDates) {
        let maxDateObject = moment(this.props.maxDate).clone();
        if (
          year < startDateObject.format('Y') ||
          year > maxDateObject.format('Y')
        ) {
          disableBtn = true;
        }
      }
    }
    return disableBtn;
  };
  applyCss = year => {
    let styleName = 'calendar-year';
    if (this.validateYearToDisable(year)) {
      styleName += ' disabled';
    }
    return styleName;
  };
  YearTable = () => {
    let years = [];
    let yearsList = moment()
      .set('year', this.state.firstYear)
      .add(25, 'year')
      .format('Y');
    let yearTable = this.getDates(this.state.firstYear, yearsList);
    // eslint-disable-next-line array-callback-return
    yearTable.map(year => {
      years.push(
        <td
          key={year}
          className={this.applyCss(year)}
          onClick={e => {
            this.handleYearClick(year);
          }}
        >
          <span className={year === this.state.year ? 'selected' : ''}>
            {year}
          </span>
        </td>
      );
    });
    let rows = [];
    let cells = [];
    years.forEach((row, i) => {
      if (i % 5 !== 0 || i === 0) {
        cells.push(row);
      } else {
        rows.push(cells);
        cells = [];
        cells.push(row);
      }
    });
    rows.push(cells);
    let yearlist = rows.map((d, i) => {
      return <tr key={i}>{d}</tr>;
    });
    return (
      <div className="calendar-year">
        <table className="calendar-year">
          <thead>
            <tr>
              <td colSpan="5" className="yearchangebtncell">
                <button
                  className="yearchangebtn mydpicon icon-mydpup yearchangebtnenabled"
                  type="button"
                  onClick={e => {
                    this.showPrevNextYears('prev');
                  }}
                ></button>
              </td>
            </tr>
          </thead>
          <tbody>{yearlist}</tbody>
          <thead>
            <tr>
              <td colSpan="5" className="yearchangebtncell">
                <button
                  className="yearchangebtn mydpicon icon-mydpdown yearchangebtnenabled"
                  type="button"
                  onClick={e => {
                    this.showPrevNextYears('next');
                  }}
                ></button>
              </td>
            </tr>
          </thead>
        </table>
        <div className="yearselector selectarrowdown" />
      </div>
    );
  };

  render() {
    return <this.YearTable />;
  }
}
