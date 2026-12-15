import { Link } from "react-router";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-purple-600 flex items-center justify-center text-2xl shadow-lg shadow-purple-200">
                🎓
              </div>

              <div>
                <div className="text-2xl font-extrabold text-gray-900 tracking-tight">
                  Marks<span className="text-purple-600">Buddy</span>
                </div>
                <p className="text-xs text-gray-500">
                  Your academic companion
                </p>
              </div>
            </Link>

            <nav
              className="flex flex-wrap items-center justify-center gap-2"
              aria-label="Main navigation"
            >
              <Link
                to="/"
                className="px-4 py-2 rounded-lg text-sm font-semibold text-purple-700 bg-purple-50"
              >
                Home
              </Link>

              <Link
                to="/percentage-calculator"
                className="px-4 py-2 rounded-lg text-sm font-semibold text-gray-600 hover:bg-purple-50 hover:text-purple-700"
              >
                Percentage Calculator
              </Link>

              <Link
                to="/cgpa-calculator"
                className="px-4 py-2 rounded-lg text-sm font-semibold text-gray-600 hover:bg-purple-50 hover:text-purple-700"
              >
                CGPA Calculator
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="max-w-5xl mx-auto px-5 py-16 sm:py-20 text-center">
          <span className="inline-block bg-purple-100 text-purple-700 text-sm font-semibold px-4 py-2 rounded-full mb-5">
            Free Academic Tools for Students
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mb-5 leading-tight">
            Free Online Percentage & CGPA Calculators
          </h1>

          <p className="text-gray-600 leading-7 max-w-3xl mx-auto mb-10">
            Calculate your examination percentage and cumulative grade point
            average with MarksBuddy. Use simple online calculators to
            understand your academic results without complicated calculations
            or registration.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 text-left">
            <Link
              to="/percentage-calculator"
              className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg hover:border-purple-200 transition"
            >
              <div className="text-4xl mb-4">📊</div>

              <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-700">
                Percentage Calculator
              </h2>

              <p className="text-gray-600 leading-7">
                Calculate your exam percentage using obtained marks and total
                marks. Get your result instantly with a simple formula.
              </p>

              <span className="inline-block mt-5 text-purple-600 font-semibold">
                Calculate Percentage →
              </span>
            </Link>

            <Link
              to="/cgpa-calculator"
              className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg hover:border-purple-200 transition"
            >
              <div className="text-4xl mb-4">🎓</div>

              <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-700">
                CGPA Calculator
              </h2>

              <p className="text-gray-600 leading-7">
                Calculate your cumulative grade point average using subject
                credits and grade points.
              </p>

              <span className="inline-block mt-5 text-purple-600 font-semibold">
                Calculate CGPA →
              </span>
            </Link>
          </div>
        </section>

        {/* Educational Content */}
        <section className="max-w-5xl mx-auto px-5 pb-16 space-y-10">
          {/* Percentage Guide */}
          <article className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              How to Calculate Percentage of Marks?
            </h2>

            <p className="text-gray-600 leading-7 mb-5">
              Percentage is a way of expressing your obtained marks as a
              proportion of the total possible marks. Students commonly use
              percentages to understand their performance in school, college,
              university, and competitive examinations.
            </p>

            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Percentage Formula
            </h3>

            <div className="bg-purple-50 border border-purple-100 rounded-xl p-5 text-center mb-5">
              <p className="text-xl font-bold text-purple-700">
                Percentage = (Obtained Marks / Total Marks) × 100
              </p>
            </div>

            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Percentage Calculation Example
            </h3>

            <p className="text-gray-600 leading-7">
              Suppose a student obtains 450 marks out of 500 in an examination.
              The percentage can be calculated as follows:
            </p>

            <div className="bg-gray-50 rounded-xl p-5 mt-3 mb-5">
              <p className="font-medium text-gray-800">
                (450 / 500) × 100 = 90%
              </p>

              <p className="text-green-700 font-semibold mt-2">
                Final Percentage: 90%
              </p>
            </div>

            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              What If Subjects Have Different Maximum Marks?
            </h3>

            <p className="text-gray-600 leading-7 mb-4">
              If your subjects have different maximum marks, add all your
              obtained marks and divide them by the sum of all maximum marks.
              Then multiply the result by 100.
            </p>

            <div className="overflow-x-auto mb-5">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-purple-50">
                    <th className="p-3 border text-gray-800">Subject</th>
                    <th className="p-3 border text-gray-800">Obtained</th>
                    <th className="p-3 border text-gray-800">Total</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td className="p-3 border">English</td>
                    <td className="p-3 border">78</td>
                    <td className="p-3 border">100</td>
                  </tr>

                  <tr>
                    <td className="p-3 border">Mathematics</td>
                    <td className="p-3 border">42</td>
                    <td className="p-3 border">50</td>
                  </tr>

                  <tr>
                    <td className="p-3 border">Science</td>
                    <td className="p-3 border">88</td>
                    <td className="p-3 border">100</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <p className="font-medium text-gray-800">
                (208 / 250) × 100 = 83.2%
              </p>

              <p className="text-green-700 font-semibold mt-2">
                Overall Percentage: 83.2%
              </p>
            </div>

            <Link
              to="/percentage-calculator"
              className="inline-block mt-6 text-purple-600 font-semibold hover:underline"
            >
              Try the Free Percentage Calculator →
            </Link>
          </article>

          {/* CGPA Guide */}
          <article className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              How to Calculate CGPA?
            </h2>

            <p className="text-gray-600 leading-7 mb-5">
              CGPA stands for Cumulative Grade Point Average. It represents
              a student's overall academic performance using grade points
              earned across subjects or courses. Some universities use
              subject credits to calculate a weighted CGPA.
            </p>

            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Credit-Weighted CGPA Formula
            </h3>

            <div className="bg-purple-50 border border-purple-100 rounded-xl p-5 text-center mb-5">
              <p className="text-lg sm:text-xl font-bold text-purple-700">
                CGPA = Σ (Credit × Grade Point) / Σ Credits
              </p>
            </div>

            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              CGPA Calculation Example
            </h3>

            <p className="text-gray-600 leading-7 mb-4">
              Suppose a student has the following grade points and credits
              across three subjects:
            </p>

            <div className="overflow-x-auto mb-5">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-purple-50">
                    <th className="p-3 border text-gray-800">Subject</th>
                    <th className="p-3 border text-gray-800">Credits</th>
                    <th className="p-3 border text-gray-800">Grade Point</th>
                    <th className="p-3 border text-gray-800">Credit × GP</th>
                  </tr>
                </thead>

                <tbody>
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

            <div className="bg-gray-50 rounded-xl p-5 mb-5">
              <p className="font-medium text-gray-800">
                Total weighted grade points = 80
              </p>

              <p className="font-medium text-gray-800 mt-2">
                Total credits = 9
              </p>

              <p className="font-medium text-gray-800 mt-2">
                CGPA = 80 / 9 = 8.89
              </p>

              <p className="text-green-700 font-semibold mt-3">
                Final CGPA: 8.89
              </p>
            </div>

            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Why Are Credits Important in CGPA?
            </h3>

            <p className="text-gray-600 leading-7">
              Credits represent the academic weight assigned to a subject.
              In a credit-weighted calculation, subjects with more credits
              contribute more to the overall CGPA than subjects with fewer
              credits.
            </p>

            <Link
              to="/cgpa-calculator"
              className="inline-block mt-6 text-purple-600 font-semibold hover:underline"
            >
              Try the Free CGPA Calculator →
            </Link>
          </article>

          {/* Percentage vs CGPA */}
          <article className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Difference Between Percentage and CGPA
            </h2>

            <p className="text-gray-600 leading-7 mb-5">
              Percentage and CGPA are two different methods of representing
              academic performance. Although both are used in educational
              institutions, they measure results differently.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-purple-50">
                    <th className="p-3 border text-gray-800">Percentage</th>
                    <th className="p-3 border text-gray-800">CGPA</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td className="p-3 border">
                      Expressed as a value out of 100.
                    </td>
                    <td className="p-3 border">
                      Expressed as a grade point average.
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 border">
                      Based on obtained and maximum marks.
                    </td>
                    <td className="p-3 border">
                      Based on grade points and sometimes subject credits.
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 border">
                      Commonly used in examination results.
                    </td>
                    <td className="p-3 border">
                      Commonly used in university grading systems.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-gray-600 leading-7 mt-5">
              The formula for converting CGPA into percentage can differ
              between universities and educational boards. Always check your
              institution's official conversion rules before using a
              conversion formula.
            </p>
          </article>

          {/* FAQs */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">
                  1. Is MarksBuddy free to use?
                </h3>

                <p className="text-gray-600 leading-7">
                  Yes. MarksBuddy provides free online percentage and CGPA
                  calculators. You can use the tools without creating an
                  account or registering.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">
                  2. How do I calculate my exam percentage?
                </h3>

                <p className="text-gray-600 leading-7">
                  Divide your obtained marks by the total possible marks and
                  multiply the result by 100. For example, 450 out of 500
                  equals 90%.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">
                  3. Can I calculate percentage for multiple subjects?
                </h3>

                <p className="text-gray-600 leading-7">
                  Yes. Add the obtained marks from all subjects and divide
                  them by the combined maximum marks. Multiply the result
                  by 100 to get the overall percentage.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">
                  4. Can I calculate CGPA using subject credits?
                </h3>

                <p className="text-gray-600 leading-7">
                  Yes. The credit-weighted CGPA method uses each subject's
                  credits and grade points to calculate the overall average.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">
                  5. Is CGPA the same as percentage?
                </h3>

                <p className="text-gray-600 leading-7">
                  No. Percentage expresses marks as a value out of 100,
                  whereas CGPA represents an average of grade points.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">
                  6. How can I convert CGPA into percentage?
                </h3>

                <p className="text-gray-600 leading-7">
                  CGPA conversion formulas vary between universities and
                  educational boards. Check your institution's official
                  guidelines to find the correct conversion method.
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">
                  7. Do I need to register to use MarksBuddy?
                </h3>

                <p className="text-gray-600 leading-7">
                  No. You can access the available calculators directly
                  without creating an account.
                </p>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="bg-purple-600 rounded-2xl p-8 sm:p-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Make Your Academic Calculations Easier
            </h2>

            <p className="text-purple-100 leading-7 max-w-2xl mx-auto mb-7">
              Calculate your examination percentage or CGPA with simple,
              free online tools designed for students.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/percentage-calculator"
                className="bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold hover:bg-purple-50 transition"
              >
                Percentage Calculator
              </Link>

              <Link
                to="/cgpa-calculator"
                className="bg-purple-800 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-900 transition"
              >
                CGPA Calculator
              </Link>
            </div>
          </section>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} MarksBuddy. Made for students.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mt-4 text-sm">
            <Link
              to="/"
              className="text-gray-500 hover:text-purple-600"
            >
              Home
            </Link>

            <Link
              to="/percentage-calculator"
              className="text-gray-500 hover:text-purple-600"
            >
              Percentage Calculator
            </Link>

            <Link
              to="/cgpa-calculator"
              className="text-gray-500 hover:text-purple-600"
            >
              CGPA Calculator
            </Link>
          </div>

          <p className="text-xs text-gray-400 mt-4">
            Simple tools to make academic calculations easier.
          </p>
        </div>
      </footer>
    </div>
  );
}