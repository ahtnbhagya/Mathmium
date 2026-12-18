```javascript
const parentReviews = [

    // =====================================================
    // 2025 REVIEWS
    // =====================================================

    {
        title: "Parent of a Kindergarten student",
        date: "May 2025",
        quote: "She loves counting with the princesses. Thank you so much for the session."
    },

    {
        title: "Parent of a Kindergarten student",
        date: "August 2025",
        quote: "Many thanks for creating such engaging lessons with animations. My daughter really enjoys them."
    },

    {
        title: "Parent of a Grade 1 student",
        date: "August 2025",
        quote: "It was the first time we heard him being proud of anything to do with math, and honestly, it was very moving."
    },

    {
        title: "Parent of a Grade 1 student",
        date: "September 2025",
        quote: "He loved the class. I've never seen him so engaged."
    },

    {
        title: "Parent of a Grade 7 student",
        date: "September 2025",
        quote: "Thank you very much for the great study material. I am really impressed with how good your visuals are explaining the concepts."
    },

    {
        title: "Parent of a Grade 1 student",
        date: "October 2025",
        quote: "The systematic approach with showing 'fingers' is an excellent way to set him up for success and help him understand those concepts."
    },

    {
        title: "Parent of a Grade 1 student",
        date: "October 2025",
        quote: "It is very encouraging to see him interacting and see those skills emerging."
    },

    {
        title: "Parent of a Grade 2 student",
        date: "October 2025",
        quote: "It is so wonderful to see him move through the class at such a fast pace. I am so happy about that."
    },

    {
        title: "Parent of a Grade 2 student",
        date: "November 2025",
        quote: "Thank you very much for the way you always design the homework to support his journey of learning."
    },

    {
        title: "Parent of a Grade 2 student",
        date: "November 2025",
        quote: "In terms of the homework, what you are proposing is an excellent idea at this point."
    },

    {
        title: "Parent of a Grade 2 student",
        date: "November 2025",
        quote: "I really appreciate the way you design the homework to support his journey of learning."
    },

    {
        title: "Parent of a Kindergarten student",
        date: "December 2025",
        quote: "My kid loves finding the numbers with the princesses. Thank you for making Maths so enjoyable for her."
    },

    {
        title: "Parent of a Kindergarten student",
        date: "December 2025",
        quote: "Thank you so much for creating such fun and engaging classes for my daughter."
    },

    {
        title: "Parent of a Grade 2 student",
        date: "December 2025",
        quote: "We are truly grateful for everything you are doing to support his learning."
    },


    // =====================================================
    // 2026 REVIEWS
    // =====================================================

    {
        title: "Parent of a Grade 2 student",
        date: "May 2026",
        quote: "I really appreciate the thought and care you put into every step of the learning process."
    },

    {
        title: "Parent of a Grade 2 student",
        date: "June 2026",
        quote: "I just wanted to send this quick note and share how wonderful it was to see that he is 'getting' and understanding the concept. It was very encouraging."
    },

    {
        title: "Parent of a Grade 2 student",
        date: "June 2026",
        quote: "Thank you very much for such a wonderful class, as always. We are so grateful for your amazing support."
    },

    {
        title: "Parent of a Grade 8 student",
        date: "September 2026",
        quote: "Thank you so much for the sessions, as always. He is lucky to have you as his maths tutor."
    },

    {
        title: "Parent of a Grade 2 student",
        date: "October 2026",
        quote: "We are so very grateful for everything you do to support our boys, especially him, as learning doesn't come easily to him. He absolutely loves your classes."
    },

    {
        title: "Parent of a Grade 2 student",
        date: "October 2026",
        quote: "We are so excited! Thank you very much, Nipuni, for your kindness, patience, empathy, and all your support in helping us make it happen."
    },

    {
        title: "Parent of a Grade 2 student",
        date: "November 2026",
        quote: "You are making a huge difference, and we are very grateful for all of your support. We have hope now that he can learn, and he believes in himself too. That is huge."
    },

    {
        title: "Parent of a Grade 8 student",
        date: "November 2026",
        quote: "Thank you very much, Nipuni, for your amazing support."
    },

    {
        title: "Parent of a Grade 4 student",
        date: "November 2026",
        quote: "The slides on finding the 9's are a very practical way to learn this times table."
    },

    {
        title: "Parent of a Grade 4 student",
        date: "November 2026",
        quote: "He really enjoyed the lesson with you! He said that he would like to work with you again since you made it fun."
    },

    {
        title: "Parent of a Grade 4 student",
        date: "December 2026",
        quote: "Thank you so much for this lesson plan, Nipuni. I greatly appreciate how organized and clearly laid out it is."
    },

    {
        title: "Parent of a Grade 2 student",
        date: "December 2026",
        quote: "The story sounds lovely. It is a wonderful idea. Thank you so very much!"
    },

    {
        title: "Parent of a Grade 4 student",
        date: "December 2026",
        quote: "Thank you for doing a great job with him."
    }

];


// =====================================================
// DISPLAY PARENT REVIEWS
// Newest reviews first, oldest reviews last.
// Colours remain permanently assigned to each review.
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("reviewsContainer");

    if (!container) {
        console.error("Mathmium: Reviews container not found.");
        return;
    }

    // Clear existing cards to prevent duplicates.
    container.innerHTML = "";

    // Profile icon SVG.
    const profileSVG = `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.8"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            <circle cx="12" cy="8" r="3.5"></circle>

            <path d="M5 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5"></path>

        </svg>
    `;

    // Display newest reviews first.
    // Colour is assigned using the review's original array index.
    [...parentReviews].reverse().forEach(function (review, reversedIndex) {

        // Calculate the original index before reversing.
        const originalIndex = parentReviews.length - 1 - reversedIndex;

        const card = document.createElement("div");
        card.className = "review-card";

        // Permanently assign the pastel colour to this review.
        card.setAttribute("data-colour", originalIndex % 10);

        // Parent information.
        const meta = document.createElement("div");
        meta.className = "review-meta";

        // Profile icon.
        const profile = document.createElement("div");
        profile.className = "profile-icon";
        profile.setAttribute("aria-label", "Parent profile");
        profile.innerHTML = profileSVG;

        // Reviewer details.
        const details = document.createElement("div");
        details.className = "reviewer-details";

        const title = document.createElement("div");
        title.className = "review-title";
        title.textContent = review.title;

        const date = document.createElement("div");
        date.className = "review-date";
        date.textContent = review.date;

        details.appendChild(title);
        details.appendChild(date);

        meta.appendChild(profile);
        meta.appendChild(details);

        // Review quotation.
        const quote = document.createElement("div");
        quote.className = "review-quote";
        quote.textContent = review.quote;

        // Assemble the card.
        card.appendChild(meta);
        card.appendChild(quote);

        container.appendChild(card);

    });

    console.log(
        "Mathmium: " +
        parentReviews.length +
        " parent reviews loaded successfully."
    );

});
```
