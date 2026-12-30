
import './LandingPage.css'

function LandingPage({ onLogin }) {
    const features = [
        {
            icon: '✦',
            title: 'AI-powered screening',
            description: 'Analyse resumes against job descriptions using AI-powered text understanding.'
        },
        {
            icon: '◎',
            title: 'Semantic matching',
            description: 'Go beyond keyword matching to identify relevant skills and experience.'
        },
        {
            icon: '↗',
            title: 'Candidate ranking',
            description: 'Compare candidates through structured match scores and skill analysis.'
        },
        {
            icon: '▤',
            title: 'Screening history',
            description: 'Revisit previous screening sessions and access saved results.'
        }
    ]

    const steps = [
        {
            number: '01',
            title: 'Upload resumes',
            description: 'Upload multiple candidate resumes in supported document formats.'
        },
        {
            number: '02',
            title: 'Add job description',
            description: 'Provide the job description to establish the screening criteria.'
        },
        {
            number: '03',
            title: 'Analyse and rank',
            description: 'Review AI-generated candidate matches, scores and skill insights.'
        }
    ]

    return (
        <div className="landing-page">

            {/* Navigation */}
            <nav className="landing-nav">
                <a href="#home" className="landing-logo">
                    <span className="logo-cv">CV</span>
                    <span>Spectra</span>
                </a>

                <div className="landing-nav-links">
                    <a href="#features">Features</a>
                    <a href="#how-it-works">How it works</a>
                </div>

                <div className="landing-nav-actions">
                    <button
                        className="nav-login"
                        onClick={onLogin}
                    >
                        Log in
                    </button>

                    <button
                        className="nav-signup"
                        onClick={onLogin}
                    >
                        Get started <span>→</span>
                    </button>
                </div>
            </nav>

            {/* Hero */}
            <section className="landing-hero" id="home">

                <div className="hero-content">
                    <div className="hero-eyebrow">
                        <span className="eyebrow-dot"></span>
                        INTELLIGENT RESUME SCREENING
                    </div>

                    <h1>
                        Find the right candidates.
                        <span> Beyond the resume.</span>
                    </h1>

                    <p className="hero-description">
                        Simplify candidate screening with AI-powered resume
                        analysis, semantic job matching and intelligent
                        candidate ranking.
                    </p>

                    <div className="hero-actions">
                        <button
                            className="hero-primary"
                            onClick={onLogin}
                        >
                            Start screening <span>→</span>
                        </button>

                        <a href="#how-it-works" className="hero-secondary">
                            Explore how it works
                        </a>
                    </div>

                    <div className="hero-note">
                        Built to make resume screening more structured and efficient.
                    </div>
                </div>

                {/* Product preview */}
                <div className="hero-visual">
                    <div className="preview-glow"></div>

                    <div className="preview-window">
                        <div className="preview-topbar">
                            <div className="preview-brand">
                                <span>CV</span> Spectra
                            </div>

                            <div className="preview-dots">
                                <i></i><i></i><i></i>
                            </div>
                        </div>

                        <div className="preview-body">
                            <div className="preview-heading">
                                <div>
                                    <span className="preview-label">
                                        SCREENING OVERVIEW
                                    </span>
                                    <h3>Candidate matches</h3>
                                </div>
                                <span className="preview-status">
                                    AI ANALYSIS
                                </span>
                            </div>

                            <div className="preview-summary">
                                <div>
                                    <strong>12</strong>
                                    <span>Resumes analysed</span>
                                </div>
                                <div>
                                    <strong>8</strong>
                                    <span>Relevant matches</span>
                                </div>
                            </div>

                            <div className="preview-table-heading">
                                <span>CANDIDATE</span>
                                <span>MATCH SCORE</span>
                            </div>

                            {[
                                { name: 'Candidate 01', role: 'Software Engineer', score: 94 },
                                { name: 'Candidate 02', role: 'Full Stack Developer', score: 87 },
                                { name: 'Candidate 03', role: 'Backend Developer', score: 79 }
                            ].map((candidate) => (
                                <div className="preview-candidate" key={candidate.name}>
                                    <div className="preview-person">
                                        <div className="preview-avatar">
                                            {candidate.name.slice(-2)}
                                        </div>
                                        <div>
                                            <strong>{candidate.name}</strong>
                                            <span>{candidate.role}</span>
                                        </div>
                                    </div>

                                    <div className="preview-score">
                                        <strong>{candidate.score}%</strong>
                                        <div className="score-track">
                                            <div
                                                style={{ width: `${candidate.score}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <div className="preview-footer">
                                <span>Illustrative dashboard preview</span>
                                <span>✦ AI insights</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="landing-section features-section" id="features">
                <div className="section-heading">
                    <span className="section-eyebrow">WHAT CVSPECTRA OFFERS</span>
                    <h2>Screen smarter, not harder.</h2>
                    <p>
                        Everything you need to turn resume screening into a
                        more organised and insightful process.
                    </p>
                </div>

                <div className="feature-grid">
                    {features.map((feature) => (
                        <article className="feature-card" key={feature.title}>
                            <div className="feature-icon">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </article>
                    ))}
                </div>
            </section>

            {/* How it works */}
            <section className="landing-section workflow-section" id="how-it-works">
                <div className="section-heading">
                    <span className="section-eyebrow">THE WORKFLOW</span>
                    <h2>From resumes to insights in three steps.</h2>
                    <p>
                        A straightforward workflow designed to simplify
                        candidate evaluation.
                    </p>
                </div>

                <div className="workflow-grid">
                    {steps.map((step) => (
                        <article className="workflow-card" key={step.number}>
                            <span className="workflow-number">{step.number}</span>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </article>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="landing-cta">
                <div>
                    <span className="section-eyebrow">READY TO GET STARTED?</span>
                    <h2>Make your next screening session simpler.</h2>
                    <p>Bring your resumes and job descriptions together in one place.</p>
                </div>

                <button onClick={onLogin} className="hero-primary">
                    Get started <span>→</span>
                </button>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <a href="#home" className="landing-logo">
                    <span className="logo-cv">CV</span>
                    <span>Spectra</span>
                </a>

                <p>AI-powered resume screening and candidate analysis.</p>

                <span className="footer-copy">
                    © {new Date().getFullYear()} CVSpectra
                </span>
            </footer>
        </div>
    )
}

export default LandingPage

