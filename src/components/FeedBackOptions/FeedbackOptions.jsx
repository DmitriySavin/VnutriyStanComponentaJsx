import './feedbackOptions.css';

export const FeedbackOptions = ({ goodCounter, neutralCounter, badCounter }) => {
    return ( 
            <ul className='list'>
      <li>
        <button type="button" onClick={goodCounter}>Good</button>
      </li>
      <li>
        <button type="button" onClick={neutralCounter}>Neutral</button>
      </li>
      <li>
        <button type="button" onClick={badCounter}>Bad</button>
      </li>
    </ul>
    )
}