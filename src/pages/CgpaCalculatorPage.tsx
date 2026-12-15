
import { Link } from "react-router";
import CGPACalculator from "../components/CgpaCalculatorPage";

export function meta() {
  const title =
    "CGPA Calculator Online – Free Credit-Based CGPA Calculator | MarksBuddy";

  const description =
    "Calculate your CGPA online for free using subject credits and grade points. Learn the CGPA formula, see calculation examples and understand CGPA conversion.";

  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    {
      property: "og:url",
      content: "https://marksbuddy-calculator.vercel.app/cgpa-calculator",
    },
    { property: "og:type", content: "website" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}

export function links() {
  return [
    {
      rel: "canonical",
      href: "https://marksbuddy-calculator.vercel.app/cgpa-calculator",
    },
  ];
}

function CGPACalculatorPage() {
  const faqs = [
    {
      question: "What does CGPA mean?",
      answer:
        "CGPA stands for Cumulative Grade Point Average. It represents a student's overall academic performance using grade points earned across subjects or courses.",
    },
    {
      question: "How is CGPA calculated?",
      answer:
        "In a credit-weighted system, multiply each subject's grade point by its credit value, add the results, and divide by the total credits.",
    },
    {
      question: "What is a good CGPA?",
      answer:
        "A good CGPA depends on your institution's grading system and academic requirements. Higher CGPA values generally represent stronger academic performance.",
    },
    {
      question: "Is CGPA the same as percentage?",
      answer:
        "No. CGPA is based on grade points, whereas percentage represents marks obtained relative to total possible marks.",
    },
    {
      question: "Can I calculate CGPA using subject credits?",
      answer:
        "Yes. A credit-weighted CGPA calculation considers both the grade points and credit values of individual subjects.",
    },
    {
      question: "How do I convert CGPA into percentage?",
      answer:
        "CGPA-to-percentage conversion rules vary between universities and educational boards. Always check your institution's official conversion formula.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-5 py-5 flex items-center justify-between">
          <Link to="/" className="text-2xl font-extrabold text-gray-900">
            Marks<span className="text-purple-600">Buddy</span>
          </Link>

          <Link
            to="/"
            className="text-purple-600 font-semibold hover:text-purple-800"
          >
            Home
          </Link>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-12 space-y-10">
        {/* Introduction */}
        <section className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Free Online CGPA Calculator
          </h1>

          <p className="text-gray-600 leading-7 max-w-3xl mx-auto">
            Calculate your Cumulative Grade Point Average using subject
            credits and grade points with MarksBuddy. Get quick results
            using our free online CGPA calculator without registration.
          </p>
        </section>

        {/* Calculator */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
            Calculate Your CGPA
          </h2>

          <CGPACalculator />
        </section>

        {/* Introduction to CGPA */}
        <article className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What Is CGPA?
          </h2>

          <p className="text-gray-600 leading-7">
            CGPA stands for Cumulative Grade Point Average. It is a
            grading method used by educational institutions to represent
            a student's academic performance. Instead of showing only
            marks, CGPA uses grade points assigned to subjects or courses.
          </p>

          <p className="text-gray-600 leading-7 mt-4">
            Some institutions calculate CGPA using subject credits.
            Subjects with higher credit values have a greater influence
            on the final CGPA than subjects with fewer credits.
          </p>
        </article>

        {/* Formula */}
        <article className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            CGPA Calculation Formula
          </h2>

          <p className="text-gray-600 leading-7 mb-5">
            In a credit-weighted grading system, CGPA is calculated
            by multiplying each subject's credits by its grade points.
            The total weighted grade points are then divided by the
            total credits.
          </p>

          <div className="bg-purple-50 border border-purple-100 rounded-xl p-5 text-center">
            <p className="text-xl font-bold text-purple-700">
              CGPA = Σ (Credit × Grade Point) / Σ Credits
            </p>
          </div>

          <div className="mt-5 space-y-2 text-gray-600">
            <p><strong>Credit:</strong> Credit value assigned to a subject.</p>
            <p><strong>Grade Point:</strong> Grade value earned in a subject.</p>
            <p><strong>Σ:</strong> Sum of all subject values.</p>
          </div>
        </article>

        {/* Example */}
        <article className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            CGPA Calculation Example
          </h2>

          <p className="text-gray-600 leading-7 mb-5">
            Suppose a student has the following grade points and
            credits across three subjects:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-purple-50">
                  <th className="p-3 border">Subject</th>
                  <th className="p-3 border">Credits</th>
                  <th className="p-3 border">Grade Point</th>
                  <th className="p-3 border">Weighted Points</th>
                </tr>
              </thead>

              <tbody className="text-gray-600">
                <tr>
                  <td className="p-3 border">Mathematics</td>
                  <td className="p-3 border">4</td>
                  <td className="p-3 border">9</td>
                  <td className="p-3 border">36</td>
                </tr>
                <tr>
                  <td className="p-3 border">English</td>
                  <td className="p-3 border">3</td>
                  <td className="p-3 border">8</td>
                  <td className="p-3 border">24</td>
                </tr>
                <tr>
                  <td className="p-3 border">Science</td>
                  <td className="p-3 border">2</td>
                  <td className="p-3 border">10</td>
                  <td className="p-3 border">20</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 mt-5 space-y-3">
            <p className="text-gray-700">
              Total weighted points = 36 + 24 + 20 = 80
            </p>

            <p className="text-gray-700">
              Total credits = 4 + 3 + 2 = 9
            </p>

            <p className="text-purple-700 font-semibold">
              CGPA = 80 / 9 = 8.89
            </p>

            <p className="text-green-700 font-bold text-lg">
              Final CGPA = 8.89
            </p>
          </div>
        </article>

        {/* Steps */}
        <article className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            How to Calculate CGPA Step by Step
          </h2>

          <ol className="list-decimal pl-6 space-y-3 text-gray-600 leading-7">
            <li>List all your subjects.</li>
            <li>Find the credit value of each subject.</li>
            <li>Enter the grade point earned in each subject.</li>
            <li>Multiply each subject's credits by its grade point.</li>
            <li>Add all the weighted grade points.</li>
            <li>Add the credits of all subjects.</li>
            <li>Divide total weighted points by total credits.</li>
          </ol>
        </article>

        {/* CGPA to percentage */}
        <article className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            How to Convert CGPA into Percentage?
          </h2>

          <p className="text-gray-600 leading-7">
            Some universities and educational boards provide their
            own formulas for converting CGPA into percentage.
            There is no single conversion formula that applies
            to every institution.
          </p>

          <p className="text-gray-600 leading-7 mt-4">
            Before converting your CGPA, check your university's
            official academic guidelines or grading regulations.
            Using the correct institutional formula helps avoid
            incorrect percentage calculations.
          </p>
        </article>

        {/* Why use MarksBuddy */}
        <article className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Why Use MarksBuddy CGPA Calculator?
          </h2>

          <ul className="list-disc pl-6 space-y-3 text-gray-600 leading-7">
            <li>Free online CGPA calculation.</li>
            <li>Credit-based grade point calculation.</li>
            <li>Simple and easy-to-use interface.</li>
            <li>Instant calculation results.</li>
            <li>No registration required.</li>
            <li>Accessible on mobile and desktop devices.</li>
          </ul>
        </article>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
            Frequently Asked Questions About CGPA
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <article
                key={index}
                className="bg-white rounded-xl p-5 border border-gray-100"
              >
                <h3 className="font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h3>

                <p className="text-gray-600 leading-7">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Internal Links */}
        <section className="bg-purple-50 border border-purple-100 rounded-2xl p-6 text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            Explore More Student Calculators
          </h2>

          <p className="text-gray-600 mb-5">
            Calculate your examination percentage using our free
            percentage calculator.
          </p>

          <Link
            to="/percentage-calculator"
            className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition"
          >
            Open Percentage Calculator →
          </Link>
        </section>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-6 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} MarksBuddy. Made for students.
        </p>
      </footer>
    </main>
  );
}

export default CGPACalculatorPage;
