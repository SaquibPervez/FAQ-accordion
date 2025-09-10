export const faqData = [
  {
    question: "What is Frontend Mentor, and how will it help me?",
    answer: "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. It's suitable for all levels and ideal for portfolio building.",
 plusurl: "./assets/images/icon-plus.svg",
    minusurl: "./assets/images/icon-minus.svg"
  },
  {
    question: "Is Frontend Mentor free?",
    answer: "Yes, Frontend Mentor offers both free and premium coding challenges, with the free option providing access to a range of projects suitable for all skill levels.",
      plusurl: "./assets/images/icon-plus.svg",
    minusurl: "./assets/images/icon-minus.svg"
  },
  {
    question: "Can I use Frontend Mentor projects in my portfolio?",
    answer: "Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent way to showcase your skills to potential employers!",
   plusurl: "./assets/images/icon-plus.svg",
    minusurl: "./assets/images/icon-minus.svg"
  },
  {
    question: "How can I get help if I'm stuck on challenge?",
    answer: "The best place to get help is inside Frontend Mentor's Discord community. There's a help channel where you can ask questions and seek support from other community members.",
      plusurl: "./assets/images/icon-plus.svg",
    minusurl: "./assets/images/icon-minus.svg"
  }
];

const wrapper = document.getElementById("wrapper");

faqData.forEach(faq => {
const faqItem = document.createElement("div");
faqItem.className = "border-b border-gray-200 pb-3";

const questionRow = document.createElement("div");
questionRow.className = "flex justify-between items-center flex-wrap cursor-pointer";

const question = document.createElement("h2");
question.innerText = faq.question;
question.className = "text-sm mobile:w-3/4 tablet:text-md font-semibold";

const image = document.createElement("img");
image.src = faq.plusurl;
image.className = "w-6 h-6 tablet:w-8 tablet:h-8 transition-transform duration-300";
image.style.cursor = "pointer";

const answer = document.createElement("p");
answer.innerText = faq.answer;
answer.className = "text-gray-700 mt-3 text-sm tablet:text-md hidden";

image.addEventListener('click', () => {
  const isOpen = answer.classList.contains("block");
  answer.classList.toggle("hidden", isOpen);
  answer.classList.toggle("block", !isOpen);
  image.src = isOpen ? faq.plusurl : faq.minusurl;
});

questionRow.appendChild(question);
questionRow.appendChild(image);
faqItem.appendChild(questionRow);
faqItem.appendChild(answer);

document.getElementById("wrapper").appendChild(faqItem);


  questionRow.appendChild(question);
  questionRow.appendChild(image);
  faqItem.appendChild(questionRow);
  faqItem.appendChild(answer);
  wrapper.appendChild(faqItem);
});


