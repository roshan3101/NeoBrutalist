'use client'

const EXPERIENCES = [
  {
    title: 'Freelance Full-Stack Developer',
    company: 'SELF_EMPLOYED',
    period: 'Nov 2025 - PRESENT',
    color: 'bg-neo-yellow',
    description: [
      'Building responsive and interactive web applications using HTML5, CSS3, and JavaScript',
      'Developing modern web applications using React, Next.js, and Node.js',
      'Creating custom web solutions tailored to client requirements',
    ],
  },
  {
    title: 'Data Entry Contract',
    company: 'Injala India',
    period: 'Aug 2025 - Nov 2025',
    color: 'bg-neo-red',
    description: [
      'Processing and entering large volumes of data with 99%+ accuracy',
      'Maintaining data quality standards and performing regular audits',
      'Collaborating with team members to meet daily and weekly targets',
    ],
  },
  {
    title: 'Project Manager',
    company: 'SELF_EMPLOYED',
    period: 'Dec 2024 - Aug 2025',
    color: 'bg-neo-green',
    description: [
      'Managing multiple client projects from initiation to completion',
      'Coordinating with development teams and ensuring project milestones',
      'Maintaining client relationships and handling project communications',
    ],
  },
  {
    title: 'Online Business Manager',
    company: 'GENUINE BAGS',
    period: 'Nov 2023 - May 2025',
    color: 'bg-neo-blue',
    description: [
      'Managing end-to-end e-commerce operations and online sales channels',
      'Developing and implementing digital marketing strategies.',
      'Overseeing inventory management and supply chain coordination',
    ],
  },
  {
    title: 'Data Entry Manager',
    company: 'Spectrum Tours & Travels',
    period: 'Jun 2023 - Nov 2023',
    color: 'bg-neo-pink',
    description: [
      'Managing customer databases and booking information systems.',
      'Implementing data backup and recovery procedures.',
      'Creating reports and analytics for business intelligence.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 max-w-7xl mx-auto">
      <h2 className="text-5xl md:text-8xl font-black uppercase mb-12 tracking-tighter text-center">
        Experience<span className="text-neo-red">_Log</span>
      </h2>

      <div className="relative border-l-4 border-black ml-4 md:ml-10 space-y-12">
        {EXPERIENCES.map((exp, idx) => (
          <div key={idx} className="reveal relative pl-8 md:pl-16">
            <div className={`absolute -left-[14px] top-2 w-6 h-6 ${exp.color} border-4 border-black`}></div>
            <div className="bg-white border-4 border-black p-6 shadow-hard hover:shadow-hard-xl transition-all">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b-2 border-dashed border-gray-300 pb-4 mb-4">
                <h3 className="text-3xl font-black uppercase">{exp.title}</h3>
                <span className="font-mono font-bold bg-neo-black text-white px-2 py-1">{exp.period}</span>
              </div>
              <p className={`font-mono text-xl mb-2 font-bold ${
                exp.color === 'bg-neo-yellow' ? 'text-neo-yellow' :
                exp.color === 'bg-neo-red' ? 'text-neo-red' :
                exp.color === 'bg-neo-green' ? 'text-neo-green' :
                exp.color === 'bg-neo-blue' ? 'text-neo-blue' :
                'text-neo-pink'
              }`}>
                @ {exp.company}
              </p>
              <ul className="list-disc list-inside font-mono text-gray-700 space-y-1">
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
