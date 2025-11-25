import { Component } from "react";
import { Statistics } from "./components/Statistics/Statistics";
import { FeedbackOptions } from "./components/FeedBackOptions/FeedbackOptions";
import { Section } from "./components/Section/Section";

import "./App.css";
export class App extends Component {
  state = {
    good: 0,
    neutral: 0,
    bad: 0,
  };

  goodCounter = () => {
    this.setState({ good: (this.state.good += 1) });
  };

  neutralCounter = () => {
    this.setState({ neutral: (this.state.neutral += 1) });
  };

  badCounter = () => {
    this.setState({ bad: (this.state.bad += 1) });
  };

countPositivePercentage() {
  const { good, neutral, bad } = this.state;
  const total = good + neutral + bad;
  return total === 0 ? 0 : Math.round((good / total) * 100);
}

  render() {
    return (
      <Section title="Please leave feedback">
        <ul>
          <FeedbackOptions
            options="#"
            onLeaveFeedback="#"
            goodCounter={this.goodCounter}
            neutralCounter={this.neutralCounter}
            badCounter={this.badCounter}
          />
        </ul>

        <h2>Statistics</h2>

        <ul>
          <Statistics
            good={this.state.good}
            neutral={this.state.neutral}
            bad={this.state.bad}
            total={this.state.good + this.state.neutral + this.state.bad}
            positivePercentage={this.countPositivePercentage}
          />
        </ul>
      </Section>
    );
  }
}

export default App;
