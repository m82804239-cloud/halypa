'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  BadgeCheck,
  User,
  Calendar,
  MapPin,
  FileImage,
  MessageSquare,
  Upload,
  Check,
  AlertCircle,
} from 'lucide-react';
import { currentUser } from '@/lib/music-data';

interface VerificationRequestModalProps {
  onClose: () => void;
}

export default function VerificationRequestModal({ onClose }: VerificationRequestModalProps) {
  const passportRef = useRef<HTMLInputElement>(null);
  
  const [form, setForm] = useState({
    realName: currentUser.realName || '',
    surname: currentUser.surname || '',
    birthDate: '',
    residence: '',
    passportImage: null as File | null,
    reason: '',
  });
  
  const [passportPreview, setPassportPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handlePassportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Faýl möçberi 5MB-dan köp bolmaly däl');
        return;
      }
      setForm(prev => ({ ...prev, passportImage: file }));
      setError('');
      const reader = new FileReader();
      reader.onloadend = () => {
        setPassportPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!form.realName || !form.surname || !form.birthDate || !form.residence || !form.passportImage || !form.reason) {
      setError('Ähli meýdançalary dolduryň');
      return;
    }
    
    setSubmitting(true);
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    setSubmitting(false);
    setSuccess(true);
  };

  const isFormValid = () => {
    return form.realName && form.surname && form.birthDate && form.residence && form.passportImage && form.reason;
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-gradient-to-b from-[#282828] to-[#181818] rounded-xl max-w-md w-full p-8 text-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-20 h-20 rounded-full bg-[#1DB954] flex items-center justify-center mx-auto mb-4">
            <Check className="w-10 h-10 text-black" />
          </div>
          <h2 className="text-white text-xl font-bold mb-2">Üstünlikli iberildi!</h2>
          <p className="text-[#b3b3b3] text-sm mb-6">
            Siziň verificasiýa haýyşyňyz admin tarapyndan gözden geçirilýär. 
            Netijeler e-poçta arkaly habar beriler.
          </p>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-[#1DB954] text-black rounded-full font-semibold hover:bg-[#1ed760] transition-colors"
          >
            Ýap
          </button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-gradient-to-b from-[#282828] to-[#181818] rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-[#1DB954] to-purple-600 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BadgeCheck className="w-6 h-6 text-white" />
            <h2 className="text-white text-lg font-bold">Verificasiýa haýyşy</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-black/20 rounded-full hover:bg-black/40 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Info Banner */}
        <div className="mx-4 mt-4 p-4 bg-[#1DB954]/10 border border-[#1DB954]/30 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#1DB954] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-white text-sm font-medium">Verificasiýa näme üçin?</p>
              <p className="text-[#b3b3b3] text-xs mt-1">
                Verificasiýa almak bilen profil belgisi alyp, has ypokylykly bolar. 
                Bu başga ulanyjylaryň sizi tanamagyna kömek edýär.
              </p>
            </div>
          </div>
        </div>

        {/* Privacy Warning */}
        <div className="mx-4 mt-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-white text-sm font-medium">Ähmiýetli duýduryş</p>
              <p className="text-[#b3b3b3] text-xs mt-1">
                Siziň şahsy maglumatlaryňyz hiç kim bilen paýlaşylmaz we diňe verificasiýa maksady bilen ulanylýar. 
                <span className="text-red-400 font-medium"> Ýalan maglumat bermek resepk derweýär we polisiýa habar bereris.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="p-4 space-y-4">
          {/* Real Name */}
          <div className="space-y-1">
            <label className="text-white text-sm font-medium flex items-center gap-2">
              <User className="w-4 h-4 text-[#1DB954]" /> Hakyky adyňyz
            </label>
            <input
              type="text"
              value={form.realName}
              onChange={(e) => setForm(prev => ({ ...prev, realName: e.target.value }))}
              placeholder="Adyňyzy ýazyň..."
              className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
            />
          </div>

          {/* Surname */}
          <div className="space-y-1">
            <label className="text-white text-sm font-medium flex items-center gap-2">
              <User className="w-4 h-4 text-[#1DB954]" /> Familýaňyz
            </label>
            <input
              type="text"
              value={form.surname}
              onChange={(e) => setForm(prev => ({ ...prev, surname: e.target.value }))}
              placeholder="Familýaňyzy ýazyň..."
              className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
            />
          </div>

          {/* Birth Date */}
          <div className="space-y-1">
            <label className="text-white text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#1DB954]" /> Dogum seneniz
            </label>
            <input
              type="date"
              value={form.birthDate}
              onChange={(e) => setForm(prev => ({ ...prev, birthDate: e.target.value }))}
              className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
            />
          </div>

          {/* Residence */}
          <div className="space-y-1">
            <label className="text-white text-sm font-medium flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#1DB954]" /> Ýaşaýan ýeriňiz
            </label>
            <input
              type="text"
              value={form.residence}
              onChange={(e) => setForm(prev => ({ ...prev, residence: e.target.value }))}
              placeholder="Şäher, ýurt..."
              className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
            />
          </div>

          {/* Passport Image */}
          <div className="space-y-1">
            <label className="text-white text-sm font-medium flex items-center gap-2">
              <FileImage className="w-4 h-4 text-[#1DB954]" /> Pasport suraty
            </label>
            <div
              onClick={() => passportRef.current?.click()}
              className="border-2 border-dashed border-[#3e3e3e] rounded-xl p-4 text-center cursor-pointer hover:border-[#1DB954] transition-colors"
            >
              <input
                ref={passportRef}
                type="file"
                accept="image/*"
                onChange={handlePassportChange}
                className="hidden"
              />
              {passportPreview ? (
                <div className="flex items-center gap-4">
                  <img
                    src={passportPreview}
                    alt="Passport"
                    className="w-24 h-16 rounded-lg object-cover"
                  />
                  <div className="text-left flex-1">
                    <p className="text-[#1DB954] font-medium">Surat saýlandy</p>
                    <p className="text-[#b3b3b3] text-xs">{form.passportImage?.name}</p>
                    <p className="text-[#b3b3b3] text-xs">Başka surat üçin bassyň</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3 py-2">
                  <Upload className="w-8 h-8 text-[#b3b3b3]" />
                  <div className="text-left">
                    <p className="text-white font-medium">Pasport suratyny göter</p>
                    <p className="text-[#b3b3b3] text-xs">PNG, JPG maks. 5MB</p>
                  </div>
                </div>
              )}
            </div>
            <p className="text-[#b3b3b3] text-[10px] mt-1">
              Pasport suraty diňe admin tarapyndan barlanýar we açyk görkezilmeýär
            </p>
          </div>

          {/* Reason */}
          <div className="space-y-1">
            <label className="text-white text-sm font-medium flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#1DB954]" /> Verificasiýa sebäbi
            </label>
            <textarea
              value={form.reason}
              onChange={(e) => setForm(prev => ({ ...prev, reason: e.target.value }))}
              placeholder="Verificasiýa almaga sebäbiňizi ýazyň..."
              rows={4}
              className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none resize-none"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400" />
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-4">
            <button
              onClick={handleSubmit}
              disabled={!isFormValid() || submitting}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-full font-semibold transition-all ${
                isFormValid() && !submitting
                  ? 'bg-[#1DB954] text-black hover:bg-[#1ed760]'
                  : 'bg-[#3e3e3e] text-[#b3b3b3] cursor-not-allowed'
              }`}
            >
              {submitting ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-black border-t-transparent rounded-full"
                  />
                  Iberilýär...
                </>
              ) : (
                <>
                  <BadgeCheck className="w-5 h-5" />
                  Haýyş iber
                </>
              )}
            </button>
            <p className="text-[#b3b3b3] text-xs text-center mt-3">
              Maglumatlaryňyz gizlin saklanýar we diňe verificasiýa üçin ulanylýar
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
