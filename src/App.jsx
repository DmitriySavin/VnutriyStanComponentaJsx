import { Component } from "react";
import { Statistics } from "./components/Statistics/Statistics";
import { FeedbackOptions } from "./components/FeedBackOptions/FeedbackOptions";
import { Section } from "./components/Section/Section";
import { Notification } from "./components/Notification/Notification";
import { GlobalStyle } from "./components/GlobalStyle";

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
    const countPositivePercentage = this.countPositivePercentage();

    const total = this.state.good + this.state.neutral + this.state.bad;
    return (
     
      <>
      <GlobalStyle />
      
      <Section title="Please leave feedback">
        
      
          <FeedbackOptions
            options="#"
            onLeaveFeedback="#"
            goodCounter={this.goodCounter}
            neutralCounter={this.neutralCounter}
            badCounter={this.badCounter}
          />
        
        <h2>Statistics</h2>

        {total === 0 ? (
          <Notification message="There is no feedback" />
        ) : (
          <Statistics
            good={this.state.good}
            neutral={this.state.neutral}
            bad={this.state.bad}
            total={this.state.good + this.state.neutral + this.state.bad}
            positivePercentage={countPositivePercentage}
          />
        )}

         
      </Section>
      </>
     
      
    );
  }
}

export default App;
