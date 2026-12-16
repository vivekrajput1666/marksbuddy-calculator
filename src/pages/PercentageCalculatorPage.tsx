import { Link } from "react-router";
import Calculator from "../components/calculator";

export function meta() {
  const title =
    "Free Percentage Calculator for Exam Marks | MarksBuddy";

  const description =
    "Calculate exam percentage online for free with MarksBuddy. Enter your obtained marks and total marks to get instant results. Learn the formula with examples.";

  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    {
      property: "og:url",
      content:
        "https://marksbuddy-calculator.vercel.app/percentage-calculator",
    },
    { name: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}

export function links() {
  return [
    {
      rel: "canonical",
      href: "https://marksbuddy-calculator.vercel.app/percentage-calculator",
    },
  ];
}

function PercentageCalculatorPage() {
  const faqs = [
    {
      question: "How do I calculate percentage from exam marks?",
      answer:
        "Divide your obtained marks by the total maximum marks and multiply the result by 100. For example, 400 out of 500 gives you 80%.",
    },
    {
      question: "What is the percentage of 400 out of 500?",
      answer:
        "400 divided by 500 and multiplied by 100 equals 80%.",
    },
    {
      question: "How can I calculate  percentage without a calculator?",
      answer:
        "Divide your obtained marks by the maximum marks and multiply by 100. You can also use the MarksBuddy calculator to get the result instantly.",
    },
    {
      question: "Is MarksBuddy's percentage calculator free?",
      answer:
        "Yes. MarksBuddy provides a free online percentage calculator that you can use without registration.",
    },
    {
      question: "Can I calculate school and college exam percentages?",
      answer:
        "Yes. The percentage formula can be used for school, college and university examination marks.",
    },
    {
      question: "What is the formula for calculating percentage?",
      answer:
        "Percentage = (Obtained Marks / Total Maximum Marks) × 100.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-5 py-5 flex items-center justify-between">
          <Link to="/" className="text-2xl font-extrabold text-gray-900">
            Marks<span className="text-purple-600">Buddy</span>
          </Link>

          <nav className="flex items-center gap-5">
            <Link
              to="/"
              className="text-purple-600 font-semibold hover:text-purple-800"
            >
              Home
            </Link>

            <Link
              to="/cgpa-calculator"
              className="text-gray-600 font-semibold hover:text-purple-700"
            >
              CGPA Calculator
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 py-12 space-y-10">
        <section className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Free Online Percentage Calculator for Exam Marks
          </h1>

          <p className="text-gray-600 leading-7 max-w-3xl mx-auto">
            Calculate your exam percentage online with MarksBuddy.
            Enter your obtained marks and total maximum marks to find
            your percentage instantly. This free marks percentage
            calculator is useful for school, college and university
            students.
          </p>
        </section>

        <section
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-8"
          aria-label="Percentage calculator"
        >
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
            Calculate Your Exam Percentage
          </h2>

          <Calculator />
        </section>

        <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What Is Exam Percentage?
          </h2>

          <p className="text-gray-600 leading-7">
            Exam percentage represents the marks you obtained compared
            with the maximum marks available in an examination. It is
            commonly used by schools, colleges and universities to
            understand academic performance.
          </p>

          <p className="text-gray-600 leading-7 mt-4">
            For example, if you score 420 marks out of 500, your
            examination percentage is 84%.
          </p>
        </article>

        <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Percentage Calculation Formula
          </h2>

          <p className="text-gray-600 leading-7 mb-5">
            You can calculate your examination percentage using a
            simple mathematical formula.
          </p>

          <div className="bg-purple-50 border border-purple-100 rounded-xl p-5 text-center">
            <p className="text-xl font-bold text-purple-700">
              Percentage = (Obtained Marks / Total Marks) × 100
            </p>
          </div>

          <div className="mt-5 space-y-3 text-gray-600 leading-7">
            <p>
              <strong className="text-gray-900">Obtained Marks:</strong>{" "}
              The marks you scored in your examination.
            </p>

            <p>
              <strong className="text-gray-900">Total Marks:</strong>{" "}
              The maximum marks available in the examination.
            </p>
          </div>
        </article>

        <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            How to Calculate Percentage from Marks?
          </h2>

          <p className="text-gray-600 leading-7">
            Suppose you scored 420 marks out of 500 in your examination.
            Here is how to calculate your percentage manually.
          </p>

          <div className="bg-gray-50 rounded-xl p-5 mt-5 space-y-3">
            <p className="text-gray-800 font-medium">
              Obtained Marks = 420
            </p>

            <p className="text-gray-800 font-medium">
              Total Marks = 500
            </p>

            <p className="text-purple-700 font-semibold">
              (420 / 500) × 100 = 84%
            </p>

            <p className="text-green-700 font-bold text-lg">
              Final Percentage = 84%
            </p>
          </div>
        </article>

        <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Steps to Calculate Your Exam Percentage
          </h2>

          <ol className="list-decimal pl-6 space-y-3 text-gray-600 leading-7">
            <li>Find the marks you obtained in your examination.</li>
            <li>Find the maximum possible marks.</li>
            <li>Divide your obtained marks by the maximum marks.</li>
            <li>Multiply the result by 100.</li>
            <li>The final result is your examination percentage.</li>
          </ol>
        </article>

        <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-5">
            Percentage Calculation Examples for Students
          </h2>

          <p className="text-gray-600 leading-7 mb-5">
            These examples show how different examination marks
            convert into percentages.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-purple-50">
                  <th className="p-3 border">Obtained Marks</th>
                  <th className="p-3 border">Total Marks</th>
                  <th className="p-3 border">Percentage</th>
                </tr>
              </thead>

              <tbody className="text-gray-600">
                {[
                  [450, 500, "90%"],
                  [400, 500, "80%"],
                  [350, 500, "70%"],
                  [420, 600, "70%"],
                  [375, 500, "75%"],
                  [480, 600, "80%"],
                ].map(([obtained, total, percentage]) => (
                  <tr key={`${obtained}-${total}`}>
                    <td className="p-3 border">{obtained}</td>
                    <td className="p-3 border">{total}</td>
                    <td className="p-3 border font-semibold text-green-700">
                      {percentage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Why Use MarksBuddy Percentage Calculator?
          </h2>

          <ul className="list-disc pl-6 space-y-3 text-gray-600 leading-7">
            <li>Free online percentage calculation.</li>
            <li>Quick results for examination marks.</li>
            <li>Simple percentage formula and examples.</li>
            <li>Useful for school, college and university students.</li>
            <li>No registration required.</li>
          </ul>
        </article>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-5 border border-gray-100"
              >
                <h3 className="font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h3>

                <p className="text-gray-600 leading-7">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-purple-50 border border-purple-100 rounded-2xl p-7 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Need to Calculate Your CGPA?
          </h2>

          <p className="text-gray-600 leading-7 mb-5">
            Use our free CGPA calculator to calculate your cumulative
            grade point average using subject credits and grade points.
          </p>

          <Link
            to="/cgpa-calculator"
            className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition"
          >
            Try CGPA Calculator
          </Link>
        </section>

        <div className="text-center pb-8">
          <Link
            to="/"
            className="inline-block text-purple-700 font-semibold hover:text-purple-900"
          >
            ← Back to MarksBuddy Home
          </Link>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-100 py-6 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} MarksBuddy. Made for students.
        </p>
      </footer>
    </div>
  );
}

export default PercentageCalculatorPage;