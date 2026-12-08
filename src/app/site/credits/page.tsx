import { generateSEO } from '@/lib/seo';
import { PHOTO_CREDITS } from '@/lib/images';
import { Container, PageHeader } from '@/components/site/primitives';

export const metadata = generateSEO({
  title: 'Crédits photos',
  description: 'Sources et licences des photographies utilisées sur le site.',
  url: '/site/credits',
});

export default function CreditsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Mentions"
        title="Crédits photos"
        intro="Les photographies du site proviennent de Wikimedia Commons et sont utilisées conformément à leurs licences libres."
      />
      <Container className="py-14">
        <div className="overflow-x-auto rounded-xl border border-stone-200">
          <table className="w-full text-left text-[15px]">
            <thead className="bg-stone-50 text-sm text-stone-500">
              <tr>
                <th className="px-5 py-3 font-medium">Photo</th>
                <th className="px-5 py-3 font-medium">Auteur</th>
                <th className="px-5 py-3 font-medium">Licence</th>
                <th className="px-5 py-3 font-medium">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {PHOTO_CREDITS.map((credit) => (
                <tr key={credit.source}>
                  <td className="px-5 py-3 text-ocean-950">{credit.label}</td>
                  <td className="px-5 py-3 text-stone-600">{credit.author}</td>
                  <td className="px-5 py-3">
                    <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-ocean-700 hover:underline">
                      {credit.license}
                    </a>
                  </td>
                  <td className="px-5 py-3">
                    <a href={credit.source} target="_blank" rel="noopener noreferrer" className="text-ocean-700 hover:underline">
                      Wikimedia Commons
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-stone-500">Images recadrées et converties au format WebP.</p>
      </Container>
    </>
  );
}
