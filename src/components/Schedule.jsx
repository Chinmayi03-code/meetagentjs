import React, {useState} from 'react'
import { MessageCircle, Settings, Calendar, Check, ClipboardList } from 'lucide-react'

// Very small heuristic parser to extract participants and time phrases from the text
function parseRequest(text){
  const t = text || ''
  // participants: look for "with X" up to on/at/tomorrow/next or end
  const withMatch = t.match(/with\s+([\w\s,&]+)/i)
  const participants = withMatch ? withMatch[1].trim().replace(/\s+and\s+/i, ', ') : ''

  // time: look for 'at 3 PM', 'tomorrow', 'next monday', 'on Friday', 'on 2025-11-07', etc.
  const timeMatch = t.match(/(tomorrow|today|next\s+\w+|on\s+\w+|on\s+\d{4}-\d{2}-\d{2}|at\s+\d{1,2}(:\d{2})?\s*(AM|PM)?)/i)
  const time = timeMatch ? timeMatch[0] : ''

  // subject/title: use leading verb phrase or 'meeting' default
  let title = 'Meeting'
  const subjMatch = t.match(/(?:schedule|set up|book)\s+(?:a\s+)?([\w\s]+?)\s*(with|on|at|tomorrow|next|$)/i)
  if(subjMatch && subjMatch[1]) title = subjMatch[1].trim()

  return {participants, time, title}
}

export default function Schedule(){
  const [text, setText] = useState('')
  const [preview, setPreview] = useState(null)
  const [scheduled, setScheduled] = useState([])

  const examples = [
    'Schedule a meeting with HR on Friday at 2 PM.',
    'Set up a call with the design team on Tuesday at 10 AM.',
    'Book a 1:1 review session with John tomorrow at 3 PM.',
    'Schedule a marketing sync with Sarah tomorrow at 4 PM.'
  ]

  function handleSend(){
    if(!text.trim()) return
    const parsed = parseRequest(text)
    setPreview({raw: text, ...parsed})
  }

  function confirmSchedule(){
    if(!preview) return
    const entry = {
      id: Date.now(),
      title: preview.title || 'Meeting',
      participants: preview.participants || 'N/A',
      time: preview.time || 'TBD',
      raw: preview.raw,
    }
    setScheduled((s) => [entry, ...s])
    setPreview(null)
    setText('')
  }

  return (
    <section className="max-w-6xl mx-auto py-12">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold">Schedule a Meeting</h1>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">Use natural language to schedule your meetings. Our AI will understand and process your request automatically.</p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-semibold">Schedule with AI</h2>
          <p className="mt-2 text-sm text-gray-500">Try: Schedule a meeting with HR on Thursday at 2 PM or set up a call with the design team on Tuesday at 10 AM.</p>

          <textarea
            value={text}
            onChange={(e)=> setText(e.target.value)}
            placeholder="Try: Schedule a meeting with HR on Thursday at 2 PM or set up a call with the design team on Tuesday at 10 AM."
            className="w-full mt-4 p-4 rounded-2xl border border-gray-200 min-h-[140px] focus:outline-none focus:ring-2 focus:ring-purple-600/20"
          />

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button onClick={handleSend} className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-5 py-2 rounded-2xl shadow hover:opacity-95">Send Request</button>
              <button onClick={() => { setText('') }} className="px-4 py-2 rounded-lg border">Clear</button>
            </div>
            <div className="text-sm text-gray-500">Tip: include participants or department names for faster routing</div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-purple-50 text-purple-600"><MessageCircle /></div>
              <div>
                <div className="font-semibold">Type Your Request</div>
                <div className="text-sm text-gray-600">Describe your meeting in plain English.</div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-purple-50 text-purple-600"><Settings /></div>
              <div>
                <div className="font-semibold">AI Processing</div>
                <div className="text-sm text-gray-600">Our AI analyzes and routes for approval.</div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-purple-50 text-purple-600"><Calendar /></div>
              <div>
                <div className="font-semibold">Auto Schedule</div>
                <div className="text-sm text-gray-600">Meeting added directly to calendar.</div>
              </div>
            </div>
          </div>

          {preview && (
            <div className="mt-6 p-4 rounded-lg bg-gray-50 border">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600">Preview parsed from your request</div>
                  <div className="mt-1 font-semibold text-lg">{preview.title || 'Meeting'}</div>
                </div>
                <div className="text-sm text-gray-600">{preview.time || 'Time: TBD'}</div>
              </div>
              <div className="mt-3 text-sm text-gray-700">Participants: {preview.participants || 'Not specified'}</div>
              <div className="mt-4 flex items-center gap-3">
                <button onClick={confirmSchedule} className="px-4 py-2 bg-green-600 text-white rounded-lg">Confirm & Schedule</button>
                <button onClick={()=> setPreview(null)} className="px-4 py-2 border rounded-lg">Cancel</button>
              </div>
            </div>
          )}

          {scheduled.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold">Scheduled Meetings</h3>
              <ul className="mt-3 space-y-2">
                {scheduled.map(s => (
                  <li key={s.id} className="p-3 bg-white border rounded-lg">
                    <div className="font-semibold">{s.title}</div>
                    <div className="text-sm text-gray-600">{s.time} • {s.participants}</div>
                    <div className="text-xs text-gray-400 mt-1">Raw: {s.raw}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <aside className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Quick Tips</h3>
            <ClipboardList className="text-gray-400" />
          </div>

          <ul className="mt-4 space-y-3 text-sm text-gray-600">
            <li className="flex items-start gap-2"><Check className="text-purple-600 mt-1"/> Be specific about date and time</li>
            <li className="flex items-start gap-2"><Check className="text-purple-600 mt-1"/> Include participants or departments</li>
            <li className="flex items-start gap-2"><Check className="text-purple-600 mt-1"/> Use natural, conversational language</li>
          </ul>

          <div className="mt-6 border-t pt-4">
            <h4 className="font-semibold">Example Requests</h4>
            <div className="mt-3 space-y-2">
              {examples.map((ex)=> (
                <button key={ex} onClick={() => setText(ex)} className="w-full text-left text-sm text-gray-700 bg-gray-50 p-3 rounded-md">{ex}</button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
