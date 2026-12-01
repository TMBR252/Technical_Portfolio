import React, { useState } from "react";

const ASPECTS = [
  "Readability",
  "Performance",
  "Security",
  "Documentation",
  "Testing",
];

const createInitialVotes = () =>
  ASPECTS.map(() => ({ upvotes: 0, downvotes: 0 }));

const FeedbackSystem = () => {
  const [votes, setVotes] = useState(createInitialVotes);

  const handleVote = (index, type) => {
    setVotes((prevVotes) =>
      prevVotes.map((vote, i) =>
        i === index ? { ...vote, [type]: vote[type] + 1 } : vote
      )
    );
  };

  return (
    <div className="my-0 mx-auto text-center w-mx-1200">
      <style>{`
        @keyframes crf-pop {
          0%   { transform: scale(1);   opacity: 0.6; }
          50%  { transform: scale(1.35); opacity: 1; }
          100% { transform: scale(1);   opacity: 1; }
        }
        .crf-count {
          display: inline-block;
          animation: crf-pop 300ms ease-out;
        }
      `}</style>

      <div className="flex wrap justify-content-center mt-30 gap-30">
        {ASPECTS.map((aspect, index) => (
          <div className="pa-10 w-300 card" key={aspect}>
            <h2>{aspect}</h2>
            <div className="flex my-30 mx-0 justify-content-around">
              <button
                className="py-10 px-15"
                data-testid={`upvote-btn-${index}`}
                onClick={() => handleVote(index, "upvotes")}
              >
                👍 Upvote
              </button>
              <button
                className="py-10 px-15 danger"
                data-testid={`downvote-btn-${index}`}
                onClick={() => handleVote(index, "downvotes")}
              >
                👎 Downvote
              </button>
            </div>
            <p className="my-10 mx-0" data-testid={`upvote-count-${index}`}>
              Upvotes:{" "}
              <strong className="crf-count" key={`up-${votes[index].upvotes}`}>
                {votes[index].upvotes}
              </strong>
            </p>
            <p className="my-10 mx-0" data-testid={`downvote-count-${index}`}>
              Downvotes:{" "}
              <strong
                className="crf-count"
                key={`down-${votes[index].downvotes}`}
              >
                {votes[index].downvotes}
              </strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedbackSystem;
