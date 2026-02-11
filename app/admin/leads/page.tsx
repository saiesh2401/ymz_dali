import prisma from '@/lib/prisma';
import Navbar from '@/components/Navbar'; // Reusing Navbar for now, though admin often has different nav

export const dynamic = 'force-dynamic'; // Ensure this page always fetches fresh data

export default async function AdminLeadsPage() {
    // In a real app, you would add authentication check here!
    // e.g., if (!session || !session.user.isAdmin) redirect('/login');

    const leads = await prisma.lead.findMany({
        orderBy: { createdAt: 'desc' },
    });

    return (
        <main className="min-h-screen bg-stone-50">
            <Navbar />
            <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
                <h1 className="font-serif text-3xl text-stone-900 mb-8">Lead Collection Dashboard</h1>

                <div className="bg-white rounded-lg shadow-sm border border-stone-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-stone-200">
                            <thead className="bg-stone-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Date</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Name</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Email</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Source</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Message</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-stone-200">
                                {leads.map((lead) => (
                                    <tr key={lead.id} className="hover:bg-stone-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-500">
                                            {new Date(lead.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-stone-900">
                                            {lead.name || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-500">
                                            {lead.email}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-500">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${lead.source === 'newsletter' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                                                }`}>
                                                {lead.source}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-stone-500 max-w-xs truncate">
                                            {lead.message || '-'}
                                        </td>
                                    </tr>
                                ))}
                                {leads.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-stone-500">
                                            No leads collected yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="mt-8 text-right">
                    <p className="text-sm text-stone-500 italic">
                        Note: This page is currently public. Add authentication before deploying to production.
                    </p>
                </div>
            </div>
        </main>
    );
}
