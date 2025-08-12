export default {

    content:["./src/**/*.{html,js,jsx,ts,tsx}","./index.html"],
    theme: {
        extend: {
            colors: {
                bg: 'var(--bg)', panel: 'var(--panel)', ink: 'var(--ink)',
                subtle: 'var(--subtle-ink)', border: 'var(--border)',
                accent: 'var(--accent)', accentInk: 'var(--accent-ink)',
                mint: 'var(--mint)', sky: 'var(--sky)', coral: 'var(--coral)', amber: 'var(--amber)',
                primary:"#000000"
            },
            borderRadius: { xs: '8px', sm: '12px', md: '16px', lg: '20px', pill: '9999px' },
            boxShadow: { panel: '0 2px 0 rgba(0,0,0,0.05), 0 8px 24px var(--shadow)' }
        }
    }

}
