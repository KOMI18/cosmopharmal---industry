// components/forms/SubmissionForm.tsx
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm, type FieldError } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, ImageIcon, Send } from 'lucide-react';
import { SubmissionFormData, submissionSchema } from '@/lib/validation';
import { Product } from '@/types/ProductType';
import { CONTACT, whatsappUrl } from '@/lib/contact';
import { buttonStyles, WhatsAppIcon } from '@/components/site/primitives';
import { cn } from '@/lib/utils';

interface SubmissionFormProps {
  products: Product[];
}

const inputClass = (error?: FieldError) =>
  cn(
    'h-11 w-full rounded-lg border bg-white px-3.5 text-[15px] text-ocean-950 outline-none transition-colors placeholder:text-stone-400 focus:border-ocean-700 focus:ring-3 focus:ring-ocean-700/15',
    error ? 'border-red-400' : 'border-stone-300'
  );

function Field({
  id,
  label,
  required,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: FieldError;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-stone-700">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600">
          <AlertCircle className="size-4" />
          {error.message}
        </p>
      )}
    </div>
  );
}

export default function SubmissionForm({ products }: SubmissionFormProps) {
  const searchParams = useSearchParams();
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submittedProduct, setSubmittedProduct] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<SubmissionFormData>({
    resolver: zodResolver(submissionSchema),
    defaultValues: { productId: '', acceptTerms: false },
  });

  // Présélection depuis une fiche produit : /site/soumissions?product=<slug>
  const productSlug = searchParams.get('product');
  useEffect(() => {
    const match = products.find((p) => p.slug === productSlug);
    if (match) setValue('productId', match.id.toString());
  }, [productSlug, products, setValue]);

  const selectedProduct = products.find((p) => p.id.toString() === watch('productId'));

  const onSubmit = async (data: SubmissionFormData) => {
    setSubmitStatus('idle');
    try {
      const response = await fetch('/api/soumissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, productId: parseInt(data.productId) }),
      });

      if (response.ok) {
        setSubmittedProduct(selectedProduct?.name ?? null);
        setSubmitStatus('success');
        reset({ productId: '', acceptTerms: false });
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="py-10 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 className="size-7 text-emerald-600" />
        </div>
        <h3 className="mt-6 font-serif text-2xl font-semibold text-ocean-950">Offre envoyée</h3>
        <p className="mx-auto mt-3 max-w-md text-stone-600">
          Merci. Notre équipe étudie votre lot et vous recontacte sous 48 h. Pour accélérer l&apos;évaluation,
          envoyez-nous dès maintenant des photos sur WhatsApp.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={whatsappUrl(submittedProduct)} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: 'whatsapp' })}>
            <WhatsAppIcon />
            Envoyer des photos sur WhatsApp
          </a>
          <button type="button" onClick={() => setSubmitStatus('idle')} className={buttonStyles({ variant: 'outline' })}>
            Proposer un autre lot
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-10" noValidate>
      <fieldset>
        <legend className="text-sm font-semibold uppercase tracking-wider text-sand-600">Vos coordonnées</legend>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field id="supplier" label="Nom et prénom" required error={errors.supplier}>
            <input id="supplier" autoComplete="name" {...register('supplier')} className={inputClass(errors.supplier)} />
          </Field>
          <Field id="company" label="Entreprise">
            <input id="company" autoComplete="organization" {...register('company')} className={inputClass()} />
          </Field>
          <Field id="email" label="E-mail" required error={errors.email}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              {...register('email')}
              className={inputClass(errors.email)}
              placeholder="vous@entreprise.com"
            />
          </Field>
          <Field id="phone" label="Téléphone / WhatsApp">
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              {...register('phone')}
              className={inputClass()}
              placeholder="+33 6 00 00 00 00"
            />
          </Field>
          <Field id="website" label="Site web" error={errors.website} className="md:col-span-2">
            <input
              id="website"
              type="url"
              {...register('website')}
              className={inputClass(errors.website)}
              placeholder="https://"
            />
          </Field>
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-semibold uppercase tracking-wider text-sand-600">Votre lot</legend>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field id="productId" label="Espèce proposée" required error={errors.productId} className="md:col-span-2">
            <select id="productId" {...register('productId')} className={inputClass(errors.productId)}>
              <option value="">Sélectionnez une espèce</option>
              {products.map((product) => (
                <option key={product.id} value={product.id.toString()}>
                  {product.name}
                </option>
              ))}
            </select>
            {selectedProduct?.priceRange && (
              <p className="mt-2 text-sm text-stone-600">
                Prix d&apos;achat indicatif : <span className="font-medium text-ocean-700">{selectedProduct.priceRange}</span>
              </p>
            )}
          </Field>
          <Field id="quantity" label="Quantité disponible" required error={errors.quantity}>
            <input id="quantity" {...register('quantity')} className={inputClass(errors.quantity)} placeholder="Ex. 500 kg" />
          </Field>
          <Field id="price" label="Prix demandé">
            <input id="price" {...register('price')} className={inputClass()} placeholder="Ex. 950 EUR/kg" />
          </Field>
          <Field id="origin" label="Origine" required error={errors.origin}>
            <input id="origin" {...register('origin')} className={inputClass(errors.origin)} placeholder="Ex. Madagascar" />
          </Field>
          <Field id="quality" label="Grade / qualité">
            <input id="quality" {...register('quality')} className={inputClass()} placeholder="Ex. Grade A, séché" />
          </Field>
          <Field id="certifications" label="Documents disponibles" className="md:col-span-2">
            <input
              id="certifications"
              {...register('certifications')}
              className={inputClass()}
              placeholder="Ex. certificat sanitaire, CITES, certificat d'origine"
            />
          </Field>
          <Field id="message" label="Description du lot" required error={errors.message} className="md:col-span-2">
            <textarea
              id="message"
              rows={5}
              {...register('message')}
              className={cn(inputClass(errors.message), 'h-auto resize-y py-3')}
              placeholder="Calibre (pièces/kg), taux d'humidité, conditionnement, disponibilité, lieu d'enlèvement…"
            />
          </Field>
        </div>
        <p className="mt-5 flex items-start gap-2.5 rounded-lg bg-ocean-50 p-4 text-sm text-stone-700">
          <ImageIcon className="mt-0.5 size-4 shrink-0 text-ocean-700" />
          <span>
            Photos et certificats : envoyez-les après validation du formulaire par WhatsApp ou à{' '}
            <a href={CONTACT.emailHref} className="font-medium text-ocean-700 hover:underline">
              {CONTACT.email}
            </a>
            .
          </span>
        </p>
      </fieldset>

      <div>
        <label className="flex items-start gap-3 text-sm text-stone-600">
          <input
            type="checkbox"
            {...register('acceptTerms')}
            className="mt-0.5 size-4 rounded border-stone-300 accent-ocean-700"
          />
          J&apos;accepte que mes données soient utilisées pour étudier mon offre et me recontacter.
        </label>
        {errors.acceptTerms && (
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600">
            <AlertCircle className="size-4" />
            {errors.acceptTerms.message}
          </p>
        )}
      </div>

      {submitStatus === 'error' && (
        <p className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="size-5 shrink-0" />
          L&apos;envoi a échoué. Réessayez ou contactez-nous directement au {CONTACT.phoneDisplay}.
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className={cn(buttonStyles({ size: 'lg' }), 'w-full sm:w-auto')}>
        {isSubmitting ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Envoi en cours…
          </>
        ) : (
          <>
            <Send />
            Envoyer mon offre
          </>
        )}
      </button>
    </form>
  );
}
