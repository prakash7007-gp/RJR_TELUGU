import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 text-center px-4">
            <h1 className="text-6xl font-bold text-green-800 mb-4">404</h1>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">పేజీ కనుగొనబడలేదు (Page Not Found)</h2>
            <p className="text-gray-600 mb-8 max-w-md">
                క్షమించండి, మీరు వెతుకుతున్న పేజీ అందుబాటులో లేదు. దయచేసి హోమ్ పేజీకి తిరిగి వెళ్లండి.
                (Sorry, the page you are looking for does not exist.)
            </p>
            <Link href="/" className="bg-green-700 text-white px-8 py-3 rounded-full hover:bg-green-800 transition">
                హోమ్ పేజీకి వెళ్లండి (Go Home)
            </Link>
        </div>
    );
}
