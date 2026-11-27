import React, { useState } from 'react';
import {
  Mail,
  MessageSquare,
  PhoneCall,
  UserCheck,
  CreditCard,
  ArrowRight,
} from 'lucide-react';
import { ComicActionPanels } from './ComicActionPanels';

interface Props {
  onBackToCity: () => void;
  onTakeQuiz: () => void;
}

export const ProtectYourselfScreen: React.FC<Props> = ({ onBackToCity, onTakeQuiz }) => {
  return (
    <div className="w-full min-h-screen bg-[#FFF9ED] text-[#002452] selection:bg-[#FFDB45] selection:text-[#002452] pb-24">
      {/* Top Banner Navigation */}
      <div className="sticky top-0 z-40 bg-[#002452] border-b-4 border-[#FFDB45] px-6 py-3 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToCity}
            className="px-4 py-1.5 rounded-full bg-white text-[#002452] font-black text-xs uppercase border-2 border-[#002452] shadow-[2px_2px_0_#002452] hover:bg-[#FFDB45] transition cursor-pointer"
          >
            ← Back to City
          </button>
          <span className="text-sm font-black text-[#FFDB45] uppercase tracking-wide hidden sm:inline">
            Official Scam Defense Guide
          </span>
        </div>

        <button
          onClick={onTakeQuiz}
          className="px-5 py-2 rounded-full bg-[#FFDB45] text-[#002452] font-black text-xs uppercase border-2 border-[#002452] shadow-[2px_2px_0_#002452] hover:scale-105 transition cursor-pointer flex items-center gap-1.5"
        >
          <span>Test Your Reflexes</span>
          <ArrowRight className="w-4 h-4 stroke-[3]" />
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        {/* HERO TITLE */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-block bg-[#FFDB45] border-2 border-[#002452] px-5 py-1.5 rounded-full text-xs font-black uppercase text-[#002452] shadow-[3px_3px_0_#002452]">
            🔍 Know the Tricks • Block the Traps
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-[#002452] leading-tight uppercase tracking-tight">
            Learn the red flags of five major scams.
          </h1>
          <p className="text-base md:text-lg font-bold text-[#002452]/80 leading-relaxed">
            Scammers use urgency, fake authority, and emotional manipulation to steal your money.
            Here is the anatomy of the 5 most dangerous fraud techniques in circulation today.
          </p>
        </div>

        {/* 6 Comic Action Panels */}
        <ComicActionPanels onTakeQuiz={onTakeQuiz} />

        {/* ======================================================== */}
        {/* SECTION 1: EMAIL SCAMS */}
        {/* ======================================================== */}
        <section className="bg-white border-4 border-[#002452] rounded-3xl shadow-[8px_8px_0_#002452] p-6 md:p-10 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#3B82F6] text-white flex items-center justify-center font-black text-2xl border-3 border-[#002452] shadow-[3px_3px_0_#002452]">
              <Mail className="w-6 h-6 stroke-[2.8]" />
            </div>
            <div>
              <div className="text-[11px] font-black uppercase text-[#3B82F6] tracking-wider">
                Threat Vector #1
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-[#002452] uppercase">
                Phishing Email Scams
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Visual Email Mockup with Red Pins */}
            <div className="relative bg-[#FFF9ED] border-3 border-[#002452] rounded-2xl p-5 shadow-[4px_4px_0_#002452] font-mono text-xs text-[#002452] space-y-3">
              <div className="flex items-center justify-between border-b-2 border-[#002452]/20 pb-2">
                <span className="font-bold text-[#002452]/70">From:</span>
                <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded font-black border border-red-300">
                  security@hdfc-verify-alert.com <span className="bg-red-500 text-white rounded-full px-1.5 py-0.5 text-[10px] ml-1">①</span>
                </span>
              </div>
              <div className="border-b-2 border-[#002452]/20 pb-2">
                <span className="font-bold text-[#002452]/70">Subject: </span>
                <span className="font-black text-red-600">
                  URGENT: Account Locked Due to Suspicious Activity <span className="bg-red-500 text-white rounded-full px-1.5 py-0.5 text-[10px]">②</span>
                </span>
              </div>
              <div className="space-y-2 py-2 text-[#002452]">
                <p className="font-bold">Dear Valued Customer,</p>
                <p>
                  A fraudulent wire transfer of ₹85,000 was attempted from IP 192.168.1.1.
                  Your account is temporarily disabled for your protection.{' '}
                  <span className="bg-red-500 text-white rounded-full px-1.5 py-0.5 text-[10px]">③</span>
                </p>
                <p className="font-bold">
                  Verify your account now to unlock:
                </p>
                <div className="p-3 bg-red-50 border-2 border-red-400 rounded-xl text-center">
                  <span className="text-blue-700 font-bold underline break-all">
                    http://secure-hdfc-update.net/login?token=8989
                  </span>{' '}
                  <span className="bg-red-500 text-white rounded-full px-1.5 py-0.5 text-[10px]">④</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-gray-200 rounded text-slate-700 text-[11px] font-bold">
                  <span>📎 Attachment: security_patch.apk</span>
                  <span className="bg-red-500 text-white rounded-full px-1.5 py-0.5 text-[10px]">⑤</span>
                </div>
              </div>
            </div>

            {/* Red Flag Explanations */}
            <div className="space-y-4">
              <h3 className="text-lg font-black text-[#002452] uppercase">
                5 Red Flags in Phishing Emails:
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#002452]">
                    1
                  </span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Unusual Email Address:</strong>
                    <p className="text-xs font-bold text-[#002452]/70">The sender's domain (e.g. @hdfc-verify-alert.com) does not match the bank's real official web address.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#002452]">
                    2
                  </span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Urgent Tone & Threats:</strong>
                    <p className="text-xs font-bold text-[#002452]/70">Claims your account will be deleted or locked immediately to rush you into making a mistake.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#002452]">
                    3
                  </span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Scare Tactics:</strong>
                    <p className="text-xs font-bold text-[#002452]/70">Fabricating high-value unauthorized transfers to induce maximum adrenaline and panic.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#002452]">
                    4
                  </span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Suspicious Links:</strong>
                    <p className="text-xs font-bold text-[#002452]/70">Links redirecting to unverified external domains designed to harvest your netbanking passwords.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#002452]">
                    5
                  </span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Unexpected Attachments:</strong>
                    <p className="text-xs font-bold text-[#002452]/70">Malicious APK or ZIP files containing spyware that reads your incoming SMS OTPs in the background.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* SECTION 2: TEXT / SMS SCAMS (SMISHING) */}
        {/* ======================================================== */}
        <section className="bg-white border-4 border-[#002452] rounded-3xl shadow-[8px_8px_0_#002452] p-6 md:p-10 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#E8572A] text-white flex items-center justify-center font-black text-2xl border-3 border-[#002452] shadow-[3px_3px_0_#002452]">
              <MessageSquare className="w-6 h-6 stroke-[2.8]" />
            </div>
            <div>
              <div className="text-[11px] font-black uppercase text-[#E8572A] tracking-wider">
                Threat Vector #2
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-[#002452] uppercase">
                Text / SMS Scams (Smishing)
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Visual Phone Mockup */}
            <div className="flex justify-center">
              <div className="w-72 bg-[#002452] border-4 border-[#002452] rounded-[3rem] p-3 shadow-[6px_6px_0_#002452]">
                <div className="bg-[#FFF9ED] rounded-[2.2rem] p-4 min-h-[380px] flex flex-col justify-between border-2 border-white">
                  <div className="text-center border-b-2 border-[#002452]/10 pb-2">
                    <div className="w-10 h-10 mx-auto rounded-full bg-[#FFDB45] border-2 border-[#002452] flex items-center justify-center text-sm font-black">
                      👤
                    </div>
                    <div className="text-[11px] font-black text-[#002452] mt-1">
                      +1 (555) 019-3321 <span className="bg-red-500 text-white rounded-full px-1.5 py-0.2 text-[9px]">①</span>
                    </div>
                  </div>

                  <div className="space-y-2 py-4">
                    <div className="bg-white p-3 rounded-2xl text-[11px] font-bold text-[#002452] leading-relaxed border-2 border-[#002452]/20 shadow-sm">
                      WARNING: You're bank account has was activity.{' '}
                      <span className="bg-red-500 text-white rounded-full px-1 text-[9px]">②</span>
                      <br />
                      Please update you're account immedately to avoid penalty!{' '}
                      <span className="bg-red-500 text-white rounded-full px-1 text-[9px]">③</span>
                      <br />
                      Enter you're PAN & PIN at{' '}
                      <span className="text-blue-600 underline font-black">
                        http://bit.ly/bank-verify-402
                      </span>{' '}
                      <span className="bg-red-500 text-white rounded-full px-1 text-[9px]">④ ⑤</span>
                    </div>
                  </div>

                  <div className="text-center py-2 border-t-2 border-[#002452]/10 text-[10px] text-[#002452]/60 font-black uppercase">
                    SMS Message • Unknown Sender
                  </div>
                </div>
              </div>
            </div>

            {/* Red Flag Explanations */}
            <div className="space-y-4">
              <h3 className="text-lg font-black text-[#002452] uppercase">
                5 Red Flags in Fake SMS Messages:
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#002452]">
                    1
                  </span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Strange Phone Numbers:</strong>
                    <p className="text-xs font-bold text-[#002452]/70">Banks send alerts from registered alpha headers (e.g., VM-SBIINB), NEVER from 10-digit personal numbers.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#002452]">
                    2
                  </span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">High-Pressure Panic:</strong>
                    <p className="text-xs font-bold text-[#002452]/70">Warnings that power, cards, or accounts will be blocked today are engineered to cause knee-jerk compliance.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#002452]">
                    3
                  </span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Bad Grammar & Typos:</strong>
                    <p className="text-xs font-bold text-[#002452]/70">"You're account has was activity" — genuine financial institutions have strict professional copy standards.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#002452]">
                    4
                  </span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Requests for Sensitive Secrets:</strong>
                    <p className="text-xs font-bold text-[#002452]/70">Banks will NEVER ask you to enter your PIN, OTP, or passwords through an SMS link.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#002452]">
                    5
                  </span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Shortened & Disguised URLs:</strong>
                    <p className="text-xs font-bold text-[#002452]/70">Services like bit.ly conceal the true destination of phishing servers.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* SECTION 3: PHONE CALL SCAMS (VISHING) */}
        {/* ======================================================== */}
        <section className="bg-white border-4 border-[#002452] rounded-3xl shadow-[8px_8px_0_#002452] p-6 md:p-10 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#EC4899] text-white flex items-center justify-center font-black text-2xl border-3 border-[#002452] shadow-[3px_3px_0_#002452]">
              <PhoneCall className="w-6 h-6 stroke-[2.8]" />
            </div>
            <div>
              <div className="text-[11px] font-black uppercase text-[#EC4899] tracking-wider">
                Threat Vector #3
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-[#002452] uppercase">
                Phone Call Scams (Vishing)
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Visual Speech Bubble Call Mockup */}
            <div className="bg-[#FFF9ED] border-3 border-[#002452] rounded-3xl p-6 shadow-[4px_4px_0_#002452] relative">
              <div className="bg-white border-2 border-[#002452] rounded-2xl p-5 shadow-sm relative mb-6">
                <p className="text-base font-bold text-[#002452] leading-snug">
                  &ldquo;Hi, I&apos;m calling from your bank to notify you that your credit card was breached. Before we begin, can you please verify your identity with your name, address, CVV and card number?&rdquo;
                </p>
                <div className="absolute -bottom-2.5 left-10 w-5 h-5 bg-white border-r-2 border-b-2 border-[#002452] transform rotate-45" />
              </div>

              <div className="bg-[#002452] text-white rounded-2xl p-4 flex items-center justify-between border-2 border-[#002452]">
                <div>
                  <div className="text-[10px] font-black text-[#FFDB45] uppercase tracking-wider">Spoofed Caller ID</div>
                  <div className="text-base font-black text-white">National Bank Fraud Unit</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-red-500 border-2 border-white flex items-center justify-center font-bold text-white">
                  📞
                </div>
              </div>
            </div>

            {/* Red Flag Explanations */}
            <div className="space-y-4">
              <h3 className="text-lg font-black text-[#002452] uppercase">
                Phone Scam Red Flags:
              </h3>
              <ul className="space-y-3 text-xs font-bold text-[#002452]/80">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-black text-base">🚩</span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Spoofed Caller ID:</strong>
                    <p>Scammers use VoIP software to fake the incoming caller number so your phone displays your actual bank's name or helpline number.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-black text-base">🚩</span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">They Ask You to Prove Who You Are:</strong>
                    <p>If the bank called you, they already have your records. They will NEVER ask you for your CVV, PIN, or netbanking passwords to "verify" you.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-black text-base">🚩</span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Secrecy & Urgency:</strong>
                    <p>Callers insist you stay on the line and tell nobody ("Don't hang up or funds will be lost!"). Always hang up and call the number on the back of your card.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* SECTION 4: AI DEEPFAKE & VOICE CLONING SCAMS */}
        {/* ======================================================== */}
        <section className="bg-white border-4 border-[#002452] rounded-3xl shadow-[8px_8px_0_#002452] p-6 md:p-10 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white flex items-center justify-center font-black text-2xl border-3 border-[#002452] shadow-[3px_3px_0_#002452]">
              <UserCheck className="w-6 h-6 stroke-[2.8]" />
            </div>
            <div>
              <div className="text-[11px] font-black uppercase text-[#F59E0B] tracking-wider">
                Threat Vector #4
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-[#002452] uppercase">
                AI Deepfake & Voice Cloning Scams
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Speech Bubble Mockup */}
            <div className="bg-[#FFF9ED] border-3 border-[#002452] rounded-3xl p-6 shadow-[4px_4px_0_#002452] relative">
              <div className="bg-white border-2 border-[#002452] rounded-2xl p-5 shadow-sm relative mb-6">
                <p className="text-base font-bold text-[#002452] leading-snug">
                  &ldquo;Grandma, it&apos;s me. I&apos;ve been in an accident. Please don&apos;t tell Mom and Dad yet—I just need you to send money right away.&rdquo;
                </p>
                <div className="absolute -bottom-2.5 left-10 w-5 h-5 bg-white border-r-2 border-b-2 border-[#002452] transform rotate-45" />
              </div>

              <div className="bg-[#002452] text-white rounded-2xl p-4 flex items-center justify-between border-2 border-[#002452]">
                <div>
                  <div className="text-[10px] font-black text-[#FFDB45] uppercase tracking-wider">Incoming Emergency Audio</div>
                  <div className="text-sm font-bold text-white">+91 70112 88990 (Unknown Caller)</div>
                </div>
                <span className="text-xl">🎙️</span>
              </div>
            </div>

            {/* Red Flag Explanations */}
            <div className="space-y-4">
              <h3 className="text-lg font-black text-[#002452] uppercase">
                How AI Voice Scams Work & Defense Moves:
              </h3>
              <ul className="space-y-3 text-xs font-bold text-[#002452]/80">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 font-black text-base">⚡</span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Unexpected Emergency:</strong>
                    <p>Scammers clone voices from 3-second audio clips on social media, then fabricate emergency hospital or arrest stories.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 font-black text-base">⚡</span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Family Secret Word:</strong>
                    <p>Create a secret family safe-word known only to your loved ones. In any emergency call, ask for the safe-word before transferring any money.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 font-black text-base">⚡</span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Always Call Back Directly:</strong>
                    <p>Disconnect immediately and call your relative on their known phone number or reach their friends/parents directly.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* SECTION 5: PAYMENT APP SCAMS */}
        {/* ======================================================== */}
        <section className="bg-white border-4 border-[#002452] rounded-3xl shadow-[8px_8px_0_#002452] p-6 md:p-10 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#10B981] text-white flex items-center justify-center font-black text-2xl border-3 border-[#002452] shadow-[3px_3px_0_#002452]">
              <CreditCard className="w-6 h-6 stroke-[2.8]" />
            </div>
            <div>
              <div className="text-[11px] font-black uppercase text-[#10B981] tracking-wider">
                Threat Vector #5
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-[#002452] uppercase">
                UPI & Payment App Traps
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Visual Phone Mockup */}
            <div className="flex justify-center">
              <div className="w-72 bg-[#002452] border-4 border-[#002452] rounded-[3rem] p-3 shadow-[6px_6px_0_#002452]">
                <div className="bg-[#FFF9ED] rounded-[2.2rem] p-4 min-h-[360px] flex flex-col justify-between border-2 border-white">
                  <div className="text-center border-b-2 border-[#002452]/10 pb-2">
                    <span className="text-xs font-black text-[#002452]">PhonePe / GPay Request</span>
                  </div>
                  <div className="p-4 bg-red-100 border-2 border-red-400 rounded-2xl text-center space-y-2">
                    <div className="text-xs font-black text-red-600 uppercase">Incoming Collect Request</div>
                    <div className="text-3xl font-black text-red-600">₹4,999.00</div>
                    <p className="text-[11px] font-bold text-[#002452]">
                      &ldquo;Enter UPI PIN to receive refund from Electricity Board&rdquo;
                    </p>
                  </div>
                  <button className="w-full py-2.5 bg-red-500 text-white font-black text-xs uppercase rounded-xl border-2 border-[#002452]">
                    Pay Now (DO NOT CLICK!)
                  </button>
                </div>
              </div>
            </div>

            {/* Red Flag Explanations */}
            <div className="space-y-4">
              <h3 className="text-lg font-black text-[#002452] uppercase">
                Payment App Rules of Thumb:
              </h3>
              <ul className="space-y-3 text-xs font-bold text-[#002452]/80">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-black text-base">🛡️</span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Entering PIN = Money Leaves Account:</strong>
                    <p>There is no mechanism in UPI where entering your 4-digit or 6-digit PIN deposits money into your account. A PIN is strictly an authorization to send money.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-black text-base">🛡️</span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">&ldquo;Accidental Overpayment&rdquo; Hoax:</strong>
                    <p>Scammers claim they sent you ₹20,000 instead of ₹2,000 by mistake and demand you send back the difference. Check your bank statement first—the money was never credited.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-black text-base">🛡️</span>
                  <div>
                    <strong className="text-sm font-black text-[#002452]">Reverse QR Code:</strong>
                    <p>Never scan a QR code sent to you via chat to &ldquo;receive&rdquo; funds for items you are selling.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* SECTION 6: BOTTOM ACTION CHECKLIST */}
        {/* ======================================================== */}
        <section className="bg-[#002452] text-white border-4 border-[#FFDB45] rounded-3xl p-8 md:p-12 shadow-[8px_8px_0_#002452] space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-[#FFDB45]">
              Spotting scams is just the beginning.
            </h2>
            <p className="text-sm font-bold text-white/80">
              Fortify your digital presence today with these 4 non-negotiable security directives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
            {[
              { title: 'Multi-Factor Auth', desc: 'Enable biometrics or authenticator tokens on all email and banking apps.', icon: '🔐' },
              { title: 'Unique Passwords', desc: 'Never reuse passwords across financial and personal accounts.', icon: '🛡️' },
              { title: 'Real-Time Alerts', desc: 'Enable instant SMS and push notifications for every debit activity.', icon: '📲' },
              { title: 'Report Promptly', desc: 'Call National Helpline 1930 within the golden hour to freeze fraudulent transfers.', icon: '🚨' },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white/10 border-2 border-white/20 rounded-2xl p-5 hover:border-[#FFDB45] transition space-y-2"
              >
                <div className="text-3xl mb-1">{card.icon}</div>
                <h4 className="text-base font-black uppercase tracking-wide text-[#FFDB45]">{card.title}</h4>
                <p className="text-xs font-bold text-white/80 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center pt-6">
            <button
              onClick={onTakeQuiz}
              className="px-8 py-4 rounded-full bg-[#FFDB45] text-[#002452] font-black text-sm uppercase tracking-wide border-4 border-[#002452] shadow-[4px_4px_0_#002452] hover:scale-105 transition cursor-pointer"
            >
              Test Your Reflexes in ScamPatrol →
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
