import Title from "@/components/Title";
import React from "react";

const TutorialPage = async ({ params }) => {
  const { slug } = await params;
  const [page_no, subject, technology, topic] = slug;
  return (
    <div>
      <Title>{technology} Tutorials</Title>
      <h2 className="text-2xl font-bold">Topic : {topic}</h2> <hr />
      <div className="flex justify-between items-center font-bold">
        <h3>{subject}</h3>
        <p>Page No : {page_no}</p>
      </div>
    </div>
  );
};

export default TutorialPage;
