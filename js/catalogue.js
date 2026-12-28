(function () {
    'use strict';

    const PRODUCTS = [
        {
            id: 'led-indoor',
            name: 'LED Screen – Indoor',
            category: 'av',
            categoryLabel: 'AV & Screens',
            keywords: 'led screen indoor',
            summary: 'Indoor LED walls for stages and presentations',
            tagline: 'High-resolution indoor LED display rental for corporate events, conferences, and product launches.',
            desc: 'Use an indoor LED wall for presentations, stage backdrops, branding or live feeds. Share your stage dimensions and audience layout so we can recommend a screen size. A technician sets up and calibrates the display and stays on site during the event.',
            includes: [
                'Indoor LED screen in the agreed size',
                'Full setup and calibration on-site',
                'Dedicated technician for event duration',
                'Content display support (HDMI, laptop, media player)',
                'Teardown and removal after event'
            ],
            specs: [
                { label: 'Pixel Pitch', value: 'P2.6 – P3.9 (indoor)' },
                { label: 'Brightness', value: '800 – 1200 nits' },
                { label: 'Available Sizes', value: '3×2M, 4×3M, 6×3M, 8×4M' },
                { label: 'Content Input', value: 'HDMI, DVI, USB, LAN' },
                { label: 'Suitable For', value: 'Indoor events only' },
            ]
        },
        {
            id: 'led-arch',
            name: 'LED Screen Welcome Arch',
            category: 'av',
            categoryLabel: 'AV & Screens',
            keywords: 'led screen welcome arch',
            summary: 'Custom LED displays for event entrances',
            tagline: 'A dramatic dual-LED arch structure that creates a stunning branded entrance for your event.',
            desc: 'The LED Screen Welcome Arch is one of our most impactful entrance features. Two large LED panels form an arch structure at your event entry, displaying custom content such as sponsor logos, event branding, animations, or welcome messages. It creates an instant wow factor and serves as a natural photo spot for guests. Ideal for gala dinners, award ceremonies, product launches, and roadshows.',
            includes: [
                'Dual LED panel arch structure',
                'Custom content and branding display',
                'Full installation and dismantling',
                'On-site technician support',
                'Content loop management'
            ],
            specs: [
                { label: 'Structure', value: 'Steel + LED panels' },
                { label: 'LED Display', value: 'Indoor P3 / P4' },
                { label: 'Content', value: 'Video, image, live feed' },
                { label: 'Suitable For', value: 'Indoor events' },
            ]
        },
        {
            id: 'sound-system',
            name: 'Sound System',
            category: 'av',
            categoryLabel: 'AV & Screens',
            keywords: 'sound system pa',
            summary: 'Line-array PA system with engineer support',
            tagline: 'A line-array PA system with microphones and live mixing for speeches and performances.',
            desc: 'Share your venue layout and audience size so we can check whether this package suits your event. The audio engineer handles setup, soundcheck, live mixing and teardown.',
            includes: [
                '4 fullrange line array speakers',
                '4 subwoofer bass units',
                '16-channel professional mixing board',
                '6 microphones (wired + wireless)',
                'Stage monitors and floor wedges',
                'Professional audio engineer for event duration'
            ],
            specs: [
                { label: 'Speaker Type', value: 'Line Array / Fullrange' },
                { label: 'Subwoofers', value: '4 units' },
                { label: 'Mixer', value: '16-channel digital' },
                { label: 'Microphones', value: '6 units (mix of wired/wireless)' },
                { label: 'Suitable For', value: 'Indoor & outdoor events' },
            ]
        },
        {
            id: 'truss',
            name: 'Truss Structure',
            category: 'av',
            categoryLabel: 'AV & Screens',
            keywords: 'truss structure aluminium',
            summary: 'Aluminium goal-post and box truss',
            tagline: 'Aluminium framework for lighting, screens and signage.',
            desc: 'Send your venue plan and a list of the equipment you want to mount. Our rigging team will check the proposed layout, load limits and venue requirements before confirming the setup.',
            includes: [
                'Aluminium box or triangle truss sections',
                'Base plates and ground supports',
                'Rigging clamps and mounting hardware',
                'Professional rigging team for installation',
                'Pre-use checks by the rigging team'
            ],
            specs: [
                { label: 'Material', value: 'Aluminium alloy' },
                { label: 'Sizes', value: 'Custom to venue' },
                { label: 'Load Capacity', value: 'Up to 500 kg on selected setups. Confirm the limit for your layout before booking.' },
                { label: 'Suitable For', value: 'Indoor & tented outdoor' },
            ]
        },
        {
            id: 'lighting-full',
            name: 'Full Stage Lighting Package',
            category: 'lighting',
            categoryLabel: 'Lighting',
            keywords: 'full stage lighting package',
            summary: 'Moving heads, wash lights & full rig',
            tagline: 'Complete professional stage lighting for large productions, concerts, and premium events.',
            desc: 'Our team programmes the lighting around your stage layout and show cues. LED washes cover the stage, moving heads add movement and follow spots track performers. Haze depends on venue approval.',
            includes: [
                '12 LED par wash lights (RGBW)',
                '4 automated moving head spot/wash units',
                '2 follow spot lights with operators',
                'DMX controller and programming',
                'Truss rig for overhead mounting',
                'Haze machine for beam definition, subject to venue approval',
                '2 lighting operators for event duration'
            ],
            specs: [
                { label: 'Par Lights', value: '12 × LED RGBW' },
                { label: 'Moving Heads', value: '4 units (spot + wash)' },
                { label: 'Control', value: 'DMX512 console' },
                { label: 'Effects', value: 'Haze + follow spots' },
                { label: 'Suitable For', value: 'Large stages, concerts, galas' },
            ]
        },
        {
            id: 'lighting-mood',
            name: 'Mood & Ambience Package',
            category: 'lighting',
            categoryLabel: 'Lighting',
            keywords: 'mood ambience lighting package',
            summary: 'Colour washes and moving head lights',
            tagline: 'Soft lighting for gala dinners, weddings and cocktail receptions.',
            desc: 'Our operator uses colour washes and moving heads to change the mood between guest arrivals, dinner and speeches. We can add smoke or haze if the venue permits it.',
            includes: [
                '8 LED par wash lights (full colour)',
                '2 automated moving head lights',
                'DMX controller with pre-programmed scenes',
                'Smoke or haze machine, subject to venue approval',
                '1 lighting operator for event duration'
            ],
            specs: [
                { label: 'Par Lights', value: '8 × LED RGBW' },
                { label: 'Moving Heads', value: '2 units' },
                { label: 'Effects', value: 'Smoke / haze machine' },
                { label: 'Suitable For', value: 'Dinners, weddings, award nights' },
            ]
        },
        {
            id: 'lighting-basic',
            name: 'Basic Lighting Package',
            category: 'lighting',
            categoryLabel: 'Lighting',
            keywords: 'basic lighting package par',
            summary: 'Four LED PAR lights with stands',
            tagline: 'Entry-level professional lighting for smaller venues, corporate meetings, and press conferences.',
            desc: 'Our crew positions four LED PAR lights around a small stage or podium to light presenters during seminars, meetings and press conferences.',
            includes: [
                '4 LED par wash lights',
                'Lighting controller and stands',
                'Full cabling and power distribution',
                'Setup and teardown by our team'
            ],
            specs: [
                { label: 'Par Lights', value: '4 × LED RGBW' },
                { label: 'Control', value: 'DMX or manual' },
                { label: 'Suitable For', value: 'Small stages, seminars, meetings' },
            ]
        },
        {
            id: 'backdrop',
            name: 'Backdrop (Wood with Printing)',
            quoteService: 'Event Carpentry & Custom Fabrication',
            category: 'stage',
            categoryLabel: 'Stage & Effects',
            keywords: 'backdrop wood printing media wall',
            summary: 'Custom printed media wall backdrop',
            tagline: 'Premium wooden panel backdrop with full custom printing — the perfect branded backdrop for any stage or photo wall.',
            desc: 'We print your artwork on a wooden panel backdrop for a stage, press conference or photo wall. Our crew installs the structure at the venue and removes it after the event.',
            includes: [
                'Custom wooden frame structure',
                'Full-panel custom printed graphic (your design)',
                'Professional installation and positioning',
                'Dismantling and removal after event',
                'Standard sizes: 3M×2.4M, 4M×2.4M, 6M×2.4M'
            ],
            specs: [
                { label: 'Frame', value: 'Engineered timber frame' },
                { label: 'Print', value: 'Full-colour digital print' },
                { label: 'Sizes', value: '3M to 6M wide' },
                { label: 'Finish', value: 'Matte or gloss laminate' },
            ]
        },
        {
            id: 'rostrum',
            name: 'Rostrum',
            quoteService: 'Event Rental',
            category: 'stage',
            categoryLabel: 'Stage & Effects',
            keywords: 'rostrum podium lectern',
            summary: 'Clear acrylic podium for speeches',
            tagline: 'Professional clear acrylic rostrum for speakers and presenters — adds a polished, authoritative stage presence.',
            desc: 'The clear acrylic podium has a microphone mounting plate and a compartment for cables. The logo panel shown in the illustration is an optional extra.',
            includes: [
                'Clear acrylic rostrum / podium',
                'Built-in microphone mounting plate',
                'Cable management compartment',
                'Delivery and setup included'
            ],
            options: ['Custom logo panel'],
            specs: [
                { label: 'Material', value: 'Premium clear acrylic' },
                { label: 'Dimensions', value: 'Standard: 60cm × 40cm top' },
                { label: 'Height', value: 'Approx. 110cm' },
            ]
        },
        {
            id: 'cold-spark',
            name: 'Cold Spark Machine',
            category: 'stage',
            categoryLabel: 'Stage & Effects',
            keywords: 'cold spark machine pyrotechnics',
            summary: 'Spark fountains for stage reveals',
            tagline: 'A timed spark effect for award ceremonies and stage reveals.',
            desc: 'Our team can synchronise spark fountains with music or lighting for awards, gala entrances and product reveals. We review operator arrangements, venue requirements and the risk assessment before confirming the setup.',
            includes: [
                '2 cold spark machines',
                'Titanium spark powder supply',
                'Remote wireless trigger system',
                '1 operator for the agreed event duration',
                'Full safety briefing and risk assessment'
            ],
            specs: [
                { label: 'Spark Height', value: 'Up to 3–4 metres' },
                { label: 'Type', value: 'Cold spark fountain' },
                { label: 'Trigger', value: 'Remote wireless control' },
                { label: 'Suitable For', value: 'Indoor or covered outdoor, subject to venue approval' },
                { label: 'Duration', value: '15–30 seconds per activation' },
            ]
        },
        {
            id: 'launching',
            name: 'Launching Gimmick',
            category: 'stage',
            categoryLabel: 'Stage & Effects',
            keywords: 'launching gimmick product reveal',
            summary: 'Product reveal & button launch mechanism',
            tagline: 'Button-triggered launch system with confetti, lights, and sound — the perfect product or event reveal moment.',
            desc: 'A guest presses a branded launch button to cue lighting and sound for the reveal. We coordinate the timing with your programme and check whether the venue permits confetti.',
            includes: [
                'Custom branded launch button(s)',
                'Wireless trigger system',
                'Confetti cannons at agreed positions, subject to venue approval',
                'Coordinated lighting effects',
                'Custom sound sting or music cue',
                '1 operator for event duration'
            ],
            specs: [
                { label: 'Trigger', value: 'Wireless button (1–4 units)' },
                { label: 'Effects', value: 'Confetti, lighting, audio' },
                { label: 'Setup Time', value: '2–3 hours prior to event' },
                { label: 'Suitable For', value: 'Product launches, award nights' },
            ]
        },
        {
            id: 'booth-3d',
            name: 'Booth 3D Design Service',
            quoteService: 'Creative & Design',
            category: 'exhibition',
            categoryLabel: 'Exhibition',
            keywords: 'booth 3d design service render',
            summary: 'Photorealistic renders before you build',
            tagline: 'Professional 3D rendering to visualise your booth concept before construction begins.',
            desc: 'Review the booth layout, graphics and finishes from several angles before fabrication. The design package includes two rounds of changes to refine the concept for approval.',
            includes: [
                'Initial brief and concept consultation',
                'Detailed 3D concept render (multiple angles)',
                '2 rounds of design revisions',
                'High-resolution final render files',
                'Floor plan layout drawing'
            ],
            specs: [
                { label: 'Deliverables', value: '3D renders + floor plan' },
                { label: 'File Formats', value: 'JPG, PDF, PNG' },
                { label: 'Revisions', value: '2 rounds included' },
                { label: 'Estimated turnaround', value: '5–7 working days' },
            ]
        },
        {
            id: 'booth-custom',
            name: 'Custom Exhibition Booth',
            category: 'exhibition',
            categoryLabel: 'Exhibition',
            keywords: 'custom exhibition booth stand',
            summary: 'Modular or full-custom display stands',
            tagline: 'A modular or custom-built stand designed for your brand and floor space.',
            desc: 'We plan the layout, build the stand and install it at the venue. Your agreed quote specifies whether standard booth lighting is included and lists any lighting upgrades separately.',
            includes: [
                'Custom 3D design and planning',
                'Full fabrication (walls, counters, storage)',
                'Branded graphics and printing',
                'On-site installation at venue',
                'Dismantling and removal post-show'
            ],
            options: [
                'Lighting upgrades such as integrated LEDs or extra spotlights',
                'AV equipment, meeting rooms or a double-decker layout, subject to venue approval'
            ],
            specs: [
                { label: 'Minimum Size', value: '3m × 3m' },
                { label: 'Structure', value: 'Modular or bespoke timber' },
                { label: 'Graphics', value: 'Full-colour digital print' },
                { label: 'Standard lighting', value: 'As specified in the agreed quote' },
            ]
        },
        {
            id: 'drone',
            name: 'Drone Videography',
            category: 'media',
            categoryLabel: 'Photo & Video',
            keywords: 'drone videography aerial',
            summary: 'Aerial filming and photography',
            tagline: 'Wide aerial views of your venue and outdoor event.',
            desc: 'Share your location, date and preferred shots. We’ll review pilot arrangements, permissions and insurance requirements with you before booking. Filming depends on site access, approvals and weather on the day.',
            includes: [
                'Drone operator for the agreed filming period',
                '4K aerial video footage',
                'High-resolution aerial photography',
                'Edited aerial highlight clip',
                'Raw footage files on delivery'
            ],
            specs: [
                { label: 'Resolution', value: '4K UHD video' },
                { label: 'Photo', value: 'High-resolution RAW + JPG' },
                { label: 'Deliverables', value: 'Edited clip + raw files' },
                { label: 'Estimated turnaround', value: '3–5 working days' },
            ]
        },
        {
            id: 'videography',
            name: 'Event Videography',
            category: 'media',
            categoryLabel: 'Photo & Video',
            keywords: 'event videography multi-cam multicam video',
            summary: 'Single or multi-camera event filming',
            tagline: 'Event footage and an edited highlight video of your programme.',
            desc: 'Choose a single camera for one viewpoint or a multi-camera package with two or three cameras to capture different angles at the same time. We agree the coverage hours, camera count and key moments with you before booking.',
            includes: [
                'A videographer for the agreed hours',
                'Lapel and boom audio capture for speeches',
                'Unedited footage from the agreed coverage',
                'Edited highlight video (3–5 minutes)',
                'Digital delivery via cloud link'
            ],
            specs: [
                { label: 'Resolution', value: '4K / 1080p' },
                { label: 'Cameras', value: '1 for single-camera coverage or 2–3 for multi-camera coverage' },
                { label: 'Audio', value: 'Lapel mic + boom' },
                { label: 'Highlight', value: '3–5 minute edit' },
                { label: 'Estimated turnaround', value: '7–14 working days' },
            ]
        },
        {
            id: 'photography',
            name: 'Event Photography',
            category: 'media',
            categoryLabel: 'Photo & Video',
            keywords: 'event photography professional',
            summary: 'Professional event & lifestyle photography',
            tagline: 'Candid event photos, speaker portraits and group shots in a private gallery.',
            desc: 'Share your programme and priority shots so the photographer can plan around speeches, launches and group photos. We edit the selected images and deliver them in a private online gallery.',
            includes: [
                'A photographer for the agreed hours',
                'Candid and directed coverage',
                'Group photography sessions',
                'Stage and speaker coverage',
                'Professionally edited high-resolution images',
                'Online gallery delivery'
            ],
            specs: [
                { label: 'Capture formats', value: 'RAW + JPG' },
                { label: 'Editing', value: 'Colour corrected + retouched' },
                { label: 'Delivery', value: 'Private online gallery' },
                { label: 'Estimated turnaround', value: '5–7 working days' },
            ]
        },
        {
            id: 'cotton-candy',
            name: 'Cotton Candy Machine',
            category: 'entertainment',
            categoryLabel: 'Entertainment',
            keywords: 'cotton candy machine floss',
            summary: 'Freshly spun candy floss for fairs and family days',
            tagline: 'A fun, crowd-pleasing cotton candy station that adds a festive touch to any event.',
            desc: 'An operator spins fresh cotton candy for guests at family days, roadshows and carnivals. Tell us your guest count and serving times so we can quote for the right quantity.',
            includes: [
                '1 professional cotton candy machine',
                'Sugar and flavouring for the agreed number of servings',
                '1 uniformed operator',
                'Serving cones and packaging'
            ],
            options: ['Branded station wrap', 'Custom candy colours on request'],
            specs: [
                { label: 'Output', value: 'Up to 120 servings/hour' },
                { label: 'Colours', value: 'Pink, blue or mixed' },
                { label: 'Operator', value: 'Included' },
                { label: 'Suitable For', value: 'Roadshows, carnivals, family events' },
            ]
        },
        {
            id: 'popcorn',
            name: 'Popcorn Machine',
            category: 'entertainment',
            categoryLabel: 'Entertainment',
            keywords: 'popcorn machine cart',
            summary: 'Popcorn cart for roadshows and events',
            tagline: 'Classic freshly-popped popcorn served hot — a crowd favourite at any event or roadshow.',
            desc: 'An operator serves hot popcorn from a retro-style cart at your roadshow, exhibition or reception. Share your guest count, serving times and choice of flavour when requesting a quote.',
            includes: [
                '1 commercial popcorn machine',
                'Popcorn kernels and oil for the agreed number of servings',
                '1 operator',
                'Serving bags or buckets'
            ],
            options: ['Branded station wrap'],
            specs: [
                { label: 'Output', value: 'Up to 150 servings/hour' },
                { label: 'Flavours', value: 'Butter, cheese, caramel' },
                { label: 'Operator', value: 'Included' },
                { label: 'Suitable For', value: 'All event types' },
            ]
        },
        {
            id: 'cocktail-table',
            name: 'Cocktail Table (High Table)',
            category: 'furniture',
            categoryLabel: 'Furniture',
            keywords: 'cocktail table high table bar',
            summary: 'Bar-height tables for receptions',
            tagline: 'Standing cocktail tables for networking sessions, registration areas, and VIP receptions.',
            desc: 'Our high cocktail tables are a staple of professional events — perfect for cocktail receptions, networking evenings, registration areas, and buffet stations. Available with optional linen covers in white, black, or custom colours. Suitable for both indoor and outdoor use. Delivered and collected by our logistics team.',
            includes: [
                'Cocktail high table unit(s)',
                'Delivery to event venue',
                'Collection after event'
            ],
            options: ['Linen cover in white, black or a custom colour'],
            specs: [
                { label: 'Table Height', value: 'Approx. 105–110cm' },
                { label: 'Table Top', value: 'Round 60cm diameter' },
                { label: 'Min. Qty', value: '2 units' },
            ]
        },
        {
            id: 'tiffany-chair',
            name: 'Tiffany Chair',
            category: 'furniture',
            categoryLabel: 'Furniture',
            keywords: 'tiffany chair banquet clear',
            summary: 'Clear Tiffany banquet chairs',
            tagline: 'Clear seating for weddings, gala dinners and corporate banquets.',
            desc: 'Our crew delivers and arranges Tiffany chairs to suit your seating plan. Send the layout, guest count and event date so we can confirm quantities and availability.',
            includes: [
                'Tiffany chairs in the agreed quantity',
                'Delivery to event venue',
                'Setup arrangement at venue',
                'Collection and removal after event'
            ],
            specs: [
                { label: 'Finish', value: 'Clear' },
                { label: 'Style', value: 'Tiffany' },
                { label: 'Weight Capacity', value: 'Up to 120 kg per chair. Confirm the rating for the selected model.' },
                { label: 'Min. Qty', value: '10 units' },
            ]
        },
        {
            id: 'lounge-sofa',
            name: 'Lounge Sofa Set',
            category: 'furniture',
            categoryLabel: 'Furniture',
            keywords: 'lounge sofa set premium',
            summary: 'Two sofas with coffee and side tables',
            tagline: 'Premium lounge seating sets for VIP areas, networking zones, and upscale event environments.',
            desc: 'Our lounge sofa sets create inviting, premium seating areas within your event — perfect for VIP lounges, networking corners, exhibition booth interiors, and breakout zones. Each set is styled to complement a sophisticated event aesthetic. Available in white, black, or neutral tones.',
            includes: [
                '2 × 2-seater sofa units',
                '1 × coffee table',
                '1 × side table',
                'Delivery and arrangement at venue',
                'Collection after event'
            ],
            specs: [
                { label: 'Sofa Style', value: 'Modern / Contemporary' },
                { label: 'Colours', value: 'White, black, grey (on availability)' },
                { label: 'Seating', value: '4 persons per set' },
                { label: 'Suitable For', value: 'Indoor use' },
            ]
        },
        {
            id: 'barricade',
            name: 'Steel Barricade',
            category: 'furniture',
            categoryLabel: 'Furniture',
            keywords: 'steel barricade crowd control fence',
            summary: 'Interlocking steel crowd barriers',
            tagline: 'Heavy-duty interlocking steel crowd control barriers for managing large gatherings and outdoor events.',
            desc: 'Our crew delivers and connects steel panels to mark queue lines and separate event areas. Share your site plan so we can review positioning and confirm the number of panels.',
            includes: [
                'Steel crowd control barrier panels (qty as required)',
                'Interlocking feet and connectors',
                'Delivery to event site',
                'Assembly and positioning by our team',
                'Collection and removal after event'
            ],
            specs: [
                { label: 'Panel Size', value: '2.2m × 1.1m' },
                { label: 'Material', value: 'Galvanised steel' },
                { label: 'Interlocking', value: 'Yes — chain or pin' },
                { label: 'Min. Qty', value: '10 panels' },
                { label: 'Suitable For', value: 'Indoor & outdoor' },
            ]
        },
        {
            id: 'welcome-arch',
            name: 'Custom Welcome Arch (Wood)',
            quoteService: 'Event Carpentry & Custom Fabrication',
            category: 'decor',
            categoryLabel: 'Decoration',
            keywords: 'custom welcome arch wood flower',
            summary: 'Wooden arch with optional flowers',
            tagline: 'A custom wooden frame for entrances, stage backdrops and photo spots.',
            desc: 'Our crew builds the wooden arch, installs it at your venue and removes it after the event. The flowers shown in the illustration are an optional extra.',
            includes: [
                'Custom wooden arch frame structure',
                'Installation at event venue',
                'Positioning on site',
                'Dismantling and removal after event'
            ],
            options: ['Flowers, fabric draping or greenery at extra cost', 'Custom sizes on request'],
            specs: [
                { label: 'Material', value: 'Natural timber / engineered wood' },
                { label: 'Standard Size', value: '2.4M wide × 2.8M tall' },
            ]
        },
        {
            id: 'balloon',
            name: 'Balloon Decoration',
            category: 'decor',
            categoryLabel: 'Decoration',
            keywords: 'balloon decoration column cluster',
            summary: 'Columns, arches and custom clusters',
            tagline: 'Custom balloon arrangements — arches, columns, and bouquets adding colour and vibrancy to any event.',
            desc: 'Choose an arch, column, bouquet or backdrop for your event. Send us your theme or brand colours so we can confirm the arrangement and available shades before booking.',
            includes: [
                'Balloon arrangement in the agreed style and colours',
                'On-site installation and styling',
                'Setup on event day',
                'Removal after event'
            ],
            specs: [
                { label: 'Types', value: 'Arch, column, bouquet, backdrop' },
                { label: 'Colours', value: 'Subject to availability' },
                { label: 'Balloon Type', value: 'Latex and foil available' },
                { label: 'Lead Time', value: '3 days minimum' },
            ]
        },
        {
            id: 'neon-sign',
            name: 'Neon Sign',
            quoteService: 'Printing & Branding Solutions',
            category: 'decor',
            categoryLabel: 'Decoration',
            keywords: 'neon sign led light letter',
            summary: 'Custom signs and light-up letters',
            tagline: 'Custom LED neon signs for branded displays and photo backdrops.',
            desc: 'Share your text or logo, preferred colours and available space. We review the design for LED neon flex and mount the finished sign on an acrylic board.',
            includes: [
                'Custom LED neon sign (your design)',
                'Acrylic backing board with wall/stand mounting',
                'Power adapter and cable',
                'Setup and positioning at venue',
                'Collection after the event for rentals'
            ],
            options: ['Purchase the sign to keep after the event'],
            specs: [
                { label: 'Technology', value: 'LED neon flex (not glass)' },
                { label: 'Colours', value: 'Wide colour range available' },
                { label: 'Backing', value: 'Clear or frosted acrylic' },
                { label: 'Power', value: 'Standard 240V plug' },
                { label: 'Estimated lead time', value: '5–7 working days' },
            ]
        }
    ];

    // Original catalogue drawings. All coordinates use a 240 × 160 artboard.
    const ink = '#23242a', white = '#fff', grey = '#d6d7da', orange = 'var(--accent)', peach = '#ffc0ad';
    const path = (d, fill = 'none', stroke = ink, width = 1.6) =>
        `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
    const ellipse = (x, y, rx, ry, fill = white, stroke = ink) =>
        `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}"/>`;
    const circle = (x, y, r, fill, stroke) => ellipse(x, y, r, r, fill, stroke);
    const group = (transform, drawing) => `<g transform="${transform}">${drawing}</g>`;
    const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
    const mirror = drawing => drawing + group('translate(240 0) scale(-1 1)', drawing);
    const deck = path('M35 125H194L210 117V124L194 132H35Z', grey)
        + path('M35 125L51 117H210L194 125Z', white) + path('M194 125V132');
    const speaker = path('M46 47H91L102 41V124L91 130H46Z', grey)
        + path('M46 47L57 41H102L91 47Z', white)
        + path('M46 47H91V130H46Z', ink) + circle(68.5,101,17,grey) + circle(68.5,101,13,ink)
        + circle(68.5,101,6,orange) + circle(68.5,65,10,grey) + circle(68.5,65,6,ink)
        + path('M95 62V78L98 76V60Z', ink);
    const truss = path('M43 125V35H197V125H182V50H58V125Z', white)
        + path('M43 50H197M58 35V50M182 35V50M43 125L58 110L43 95L58 80L43 65L58 50M197 125L182 110L197 95L182 80L197 65L182 50M58 50L73 35L89 50L104 35L120 50L136 35L151 50L167 35L182 50')
        + mirror(path('M36 125H65V131H36Z', orange));
    const lens = circle(0,0,28,white) + circle(0,0,23,ink) + circle(0,0,16,grey)
        + circle(0,0,11,ink) + circle(5,-5,3.6,white,white) + path('M-10 1A10 10 0 0 0 -2 10','none',orange,2);
    const flash = path('M0 -10Q0 0 -9 0Q0 0 0 10Q0 0 9 0Q0 0 0 -10Z',orange,orange);
    const display = path('M49 34H184L194 29V106L184 111H49Z',grey)
        + path('M49 34L59 29H194L184 34Z', white)
        + path('M49 34H184V111H49Z',ink)
        + path('M54 39H179V106H54Z',white)
        + path('M54 96L88 62L132 106H54Z',peach,'none')
        + circle(136,68,23,orange,'none')
        + path('M84 106L121 70L157 106ZM131 106L179 58V106Z',ink,'none')
        + path('M55 47H85M55 53H71','none',ink,2);
    const booth = path('M40 49H156V118H40Z',white) + path('M156 49L183 38V107L156 118Z',grey)
        + path('M40 49L65 38H183L156 49Z',grey) + path('M40 49H156V66H40Z',orange)
        + path('M156 49L183 38V55L156 66Z',peach) + path('M50 57H74','none',white,3)
        + path('M50 118V72H57V118ZM141 118V72H149V118Z',ink)
        + path('M74 77H118V102H74Z',ink) + path('M78 97L89 85L101 97L114 80V98H78Z',orange,'none')
        + path('M33 126L66 110H203L172 126Z',white)
        + path('M33 126H172L203 110V117L172 133H33Z',grey)
        + path('M115 101L132 94H176L160 101Z',white)
        + path('M115 101H160V123H115Z',orange)
        + path('M160 101L176 94V116L160 123Z',peach);
    const drawings = {
        'led-indoor': deck + mirror(path('M66 108H72V121H66Z',ink)) + display,
        'led-arch': deck + path('M53 121V35H172V121H149V58H76V121Z',ink)
            + path('M53 35L66 29H185L172 35Z',grey)
            + path('M172 35L185 29V115L172 121ZM76 58H149V64H89V115L76 121Z',grey)
            + path('M57 117V39H168V117H153V54H72V117Z',white)
            + path('M57 87L72 72V117H57ZM57 71L72 56V64L57 79ZM153 97L168 82V117H153ZM153 81L168 66V74L153 89Z',orange,'none')
            + path('M91 46H134','none',ink,3) + path('M110 121L119 111L128 121M119 112V130','none',orange,2),
        'sound-system': mirror(speaker) + mirror(path('M34 72Q23 86 34 100M27 65Q10 86 27 107','none',orange,2.4))
            + path('M110 79V95M116 69V105M122 76V98M128 82V92','none',ink,2.2),
        truss: truss
            + path('M43 35L55 29H209L197 35ZM197 35L209 29V119L197 125Z',grey)
            + path('M197 50L209 44M197 65L209 59M197 80L209 74M197 95L209 89M197 110L209 104')
            + path('M69 57V70H84V57ZM155 57V70H170V57Z',ink)
            + path('M76 50V57M162 50V57') + path('M71 69H82M157 69H168','none',orange,2),
        'lighting-full': path('M46 34H194V45H46Z',white)
            + repeat(10,i=>group(`translate(${46+i*14.8} 34)`,path(i%2===0?'M0 11L14.8 0':'M0 0L14.8 11')))
            + mirror(path('M79 66L117 123H62Z',peach,'none') + path('M102 64L166 123H149Z',orange,'none')
                + path('M65 46V57Q65 66 75 66H80Q90 66 90 57V46')
                + path('M70 57Q70 46 82 51L90 63L76 71Z',ink)
                + path('M76 70L90 62','none',orange,3)
                + path('M94 46V57L102 66L111 57V46Z',ink))
            + deck,
        'lighting-mood': path('M34 35Q120 90 206 35M34 35Q114 131 206 35')
            + repeat(7,i=>{
                const t=(i+1)/8, x=34+172*t, y=35+110*t*(1-t);
                return path(`M${x} ${y}v8`)+circle(x,y+12,4.7,i%2?white:orange);
            }) + mirror(path('M58 56V93M58 105V131','none',ink,1.3)
                + path('M50 97L58 88L66 97V117L58 126L50 117Z',white)
                + ellipse(58,107,4,10,orange)) + group('translate(120 110)',flash)
            + group('translate(147 91) scale(.65)',flash) + group('translate(92 102) scale(.55)',flash),
        'lighting-basic': mirror(path('M81 95L131 27H168L93 103Z',peach,'none')
            + path('M58 90V115H99V90M77 115V125M58 125H97V131H58Z',grey)
            + group('translate(78 94) rotate(32)',path('M-15 -17H15V11Q15 20 7 20H-7Q-15 20 -15 11Z',ink)
                + ellipse(0,-17,15,6,orange) + path('M-9 4H9M-9 9H9','none',white,1.2))),
        backdrop: deck + path('M51 42L64 36H191V116L178 122H51Z',grey)
            + path('M51 42H178V122H51Z',white) + path('M178 42L191 36')
            + circle(141,76,22,peach,'none')
            + path('M51 94L74 71L125 122H51Z',orange,'none')
            + path('M78 122L119 81L161 122ZM139 122L178 83V122Z',ink,'none')
            + path('M61 54H96M61 61H81','none',ink,2.5),
        rostrum: path('M86 124L106 116H156L141 124V131H86Z',grey) + path('M86 124H141L156 116V123L141 131')
            + path('M97 56H128V121H97Z',white) + path('M128 56L144 50V114L128 121Z',grey)
            + path('M80 50H142L158 43V55L142 63H80Z',grey)
            + path('M80 50L98 43H158L142 50Z',white) + path('M80 50H142V63H80Z',ink)
            + path('M93 62H132V95L113 103L93 95Z',orange) + path('M101 73H124M101 79H115','none',white,2)
            + path('M112 46V30L104 26M127 46V30L135 26')+path('M105 26L99 23M135 26L141 23','none',ink,5),
        'cold-spark': path('M92 94H137L151 87V123L137 130H92Z',grey)
            + path('M92 94L107 87H151L137 94Z',white) + path('M92 94H137V130H92Z',ink)
            + path('M101 104H126M101 110H126M101 116H126','none',grey,2)
            + ellipse(121,90,8,2.4,orange) + mirror(path('M119 86L101 39M114 80L88 56M120 77L117 28','none',orange,1.5)
                + group('translate(85 46) scale(.65)',flash)+group('translate(102 26) scale(.45)',flash)
                + path('M105 64L98 56M111 45L107 32M93 71L86 65')),
        launching: ellipse(120,125,46,8,grey) + path('M90 69H150V123C150 130 90 130 90 123Z',white)
            + ellipse(120,69,35,8,ink) + path('M97 69V61C97 48 143 48 143 61V69C143 77 97 77 97 69Z',orange)
            + ellipse(120,60,23,6,peach) + path('M120 27V42M86 33L96 45M154 33L144 45M73 55L84 58M167 55L156 58','none',orange,2.8)
            + path('M108 91L132 91L120 110Z',ink) + mirror(group('translate(62 81) scale(.74)',flash)),
        'booth-custom': booth,
        'booth-3d': path('M42 29H198V120H42Z',ink) + path('M47 35H193V114H47Z',white)
            + path('M44 120H196L213 133H27Z',grey) + path('M27 133H213V137H27Z',white)
            + group('translate(44 19) scale(.62)',booth)
            + path('M56 42H64M56 48H64M56 54H64M56 60H64M106 129H134')
            + path('M156 86L178 98L166 101L162 112Z',white),
        drone: mirror(path('M101 77L54 66V59L111 68L101 53L81 47V41L113 46L119 70Z',grey)
            + path('M50 66V55H62V66ZM76 47V36H86V47Z',ink)
            + ellipse(56,55,29,2.5,white) + ellipse(81,36,23,2,white)
            + path('M100 80L88 113H76M99 83L93 112','none',ink,2.5))
            + path('M92 72L103 60H137L148 72L139 87H101Z',white)
            + path('M93 72H147L139 87H101Z',ink) + path('M108 78H132','none',orange,3)
            + path('M108 87H132V105H108Z',grey) + circle(120,96,7,ink) + circle(120,96,3,orange)
            + ellipse(120,127,35,3,grey,'none'),
        videography: path('M58 57H80V43H142V60M63 59V37H125V44H73V61Z',grey)
            + path('M63 55H147V103H63Z',ink)
            + path('M147 66H165V94H147Z',grey) + path('M165 65L188 54V106L165 95Z',white)
            + path('M178 59V101M188 54H194V106H188Z',ink)
            + path('M48 66H111V108H48Z',white)
            + path('M52 70H107V104H52Z',grey) + path('M72 77L90 87L72 97Z',orange)
            + circle(131,70,6,orange) + path('M117 92H139M117 86H139','none',white,1.6)
            + path('M100 103H131V112H100ZM111 112L90 134M122 112L142 134M116 112V134',ink,ink,3),
        photography: path('M51 57H88L98 41H138L150 57H181V122H51Z',grey)
            + path('M57 56V48H76V56ZM157 56V49H173V56Z',ink)
            + path('M51 68H181V116H51Z',ink)
            + path('M52 70H75V116H52Z',orange)
            + path('M106 51H131','none',ink,3)
            + group('translate(121 90) scale(1.29)',lens)
            + circle(167,80,4,white) + group('translate(182 36)',flash)
            + group('translate(198 48) scale(.55)',flash),
        'cotton-candy': path('M87 96H151V130H87Z',white) + path('M151 96L163 91V124L151 130Z',grey)
            + circle(140,117,5,orange) + path('M97 115H123M97 120H123')
            + path('M64 74Q67 106 119 106Q171 106 174 74Z',grey)
            + ellipse(119,74,55,10,white) + ellipse(119,74,11,5,ink)
            + path('M118 76L143 41','none',ink,3)
            + path('M102 45Q89 28 111 24Q123 13 137 26Q157 21 159 41Q174 50 154 60Q144 71 127 59Q108 65 107 54Q96 54 102 45Z',peach)
            + path('M111 39Q111 31 121 31M140 54Q151 55 151 47','none',white,3),
        popcorn: path('M82 44H159V93H82Z',white)
            + path('M87 44V93M154 44V93M121 46V64M99 62H144Q139 79 122 79Q105 79 99 62Z',grey)
            + path('M84 91Q86 81 95 84Q102 74 110 84Q115 77 125 84Q134 72 141 80Q151 77 157 91Z',peach)
            + path('M63 49L80 30H161L178 49Z',white)
            + repeat(4,i=>path(`M${80+20*i} 30h10l${i*8-12} 19h-14Z`,orange,'none'))
            + path('M63 49H178V54H63ZM78 93H164V117H78Z',orange)
            + path('M95 100H146M103 108H137','none',white,2)
            + circle(93,118,17,white) + circle(93,118,11,grey) + circle(93,118,4,orange)
            + path('M155 118V134M149 134H162M164 99L185 89H201','none',ink,3),
        'cocktail-table': ellipse(120,122,37,8,grey)
            + path('M115 56H125V112Q125 119 143 122Q120 127 97 122Q115 118 115 112Z',white)
            + path('M67 45V52C67 69 173 69 173 52V45Z',ink)
            + ellipse(120,45,53,13,white)
            + path('M70 48C78 61 162 61 170 48','none',orange,2.8)
            + path('M89 38Q106 34 124 35','none',grey,2.6),
        'tiffany-chair': path('M81 37L90 132H96L90 36ZM147 36L138 132H144L155 34Z',white)
            + path('M80 32H156V39H80ZM85 69H151V75H85Z',white)
            + repeat(5,i=>group(`translate(${95+11.5*i} 39)`,path('M0 0H3L4 13L3 30H0L-1 13Z',grey)))
            + path('M87 81H151L161 94H78Z',peach)
            + path('M78 94H161V101H78Z',orange)
            + path('M81 101H87L85 137H79ZM151 101H157L159 137H153Z',white) + path('M84 118H154','none',ink,3),
        'lounge-sofa': path('M48 94V59Q48 50 57 50H183Q192 50 192 59V94Z',grey)
            + mirror(path('M58 89V64Q58 57 65 57H113Q119 57 119 64V89Z',white)
                + path('M64 104H117V89H62Z',white))
            + mirror(path('M59 79L71 59L95 72L83 91Z',peach) + path('M50 109V130H56L61 109Z',ink))
            + path('M39 89Q39 82 45 82H56Q62 82 62 89V103H178V89Q178 82 184 82H195Q201 82 201 89V119H39Z',white)
            + path('M62 103H178M39 116H201','none',orange,2),
        barricade: path('M46 132V49Q46 40 55 40H185Q194 40 194 49V132M46 101H194','none',ink,4)
            + repeat(11,i=>path(`M${58+12.4*i} 41V101`,'none',ink,2.1))
            + mirror(path('M31 135L58 122M46 117L34 134M46 117L57 122','none',ink,3))
            + path('M82 57H158V83H82Z',white)
            + repeat(4,i=>path(`M${85+16*i} 80l9 -20h8l-9 20Z`,orange,'none')),
        'welcome-arch': path('M60 128V79A60 60 0 0 1 180 79V128H165V79A45 45 0 0 0 75 79V128Z',white)
            + path('M68 126V79A52 52 0 0 1 172 79V126','none',grey,2.1)
            + mirror(path('M53 126H83V133H53Z',ink))
            + path('M57 73Q32 71 34 55Q49 52 57 73ZM65 50Q45 42 55 29Q70 36 65 50ZM179 88Q188 61 204 65Q206 78 179 88Z',peach)
            + circle(60,63,10,orange)+circle(76,53,11,white)+circle(75,70,9,peach)
            + circle(177,96,11,white)+circle(168,84,8,orange),
        balloon: path('M74 84L121 126L167 88M120 72L121 126M96 100L121 126L144 100')
            + ellipse(78,70,21,25,peach) + ellipse(161,70,21,25,white)
            + ellipse(120,49,25,29,orange) + ellipse(97,86,20,24,white) + ellipse(143,86,20,24,orange)
            + path('M105 46Q105 34 117 31M65 70Q65 61 73 57M131 84Q131 75 140 73','none',white,3)
            + path('M121 124Q107 113 106 125Q106 131 121 124Q135 114 136 124Q136 134 121 124M121 126L113 139M121 126L129 139','none',ink,2),
        'neon-sign': path('M45 46H195V116H45Z',ink)
            + path('M77 46L94 28H146L163 46M195 104H204V131H174')
            + circle(54,55,2,white) + circle(186,55,2,white)
            + path('M63 99V63L83 99V63M113 63H95V99H113M95 81H110M148 81C148 57 123 57 123 81S148 105 148 81ZM159 99V63L179 99V63','none',orange,5)
            + path('M63 99V63L83 99V63M113 63H95V99H113M95 81H110M148 81C148 57 123 57 123 81S148 105 148 81ZM159 99V63L179 99V63','none',white,1.3)
    };

    function picture(product) {
        return `<span class="product-picture" aria-hidden="true">
            <svg viewBox="0 0 240 160" fill="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
                <ellipse cx="120" cy="132" rx="79" ry="4.5" fill="#23242a" opacity=".07"/>
                ${drawings[product.id]}
            </svg>
        </span>`;
    }

    function card(product) {
        return `<a class="product-item" href="product?id=${product.id}">
            ${picture(product)}
            <span class="product-label">${product.categoryLabel}</span>
            <span class="product-name">
                ${product.name}
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>
            </span>
            <span class="product-summary">${product.summary}</span>
        </a>`;
    }

    function showCatalogue(grid) {
        const search = document.getElementById('productSearch');
        const category = document.getElementById('productCategory');
        const count = document.getElementById('productCount');
        const empty = document.getElementById('noResults');
        const categories = new Map(PRODUCTS.map(p => [p.category, p.categoryLabel]));
        categories.forEach((label, key) => category.add(new Option(label, key)));
        grid.innerHTML = PRODUCTS.map(card).join('');
        document.getElementById('catalogueTools').hidden = false;

        const products = PRODUCTS.map((p, i) => ({
            item: grid.children[i],
            category: p.category,
            terms: [p.name, p.categoryLabel, p.summary, p.keywords].join(' ').toLowerCase()
        }));

        function filter() {
            const words = search.value.toLowerCase().trim().split(/\s+/);
            let visible = 0;
            for (const product of products) {
                const inCategory = category.value === 'all' || category.value === product.category;
                product.item.hidden = !inCategory || !words.every(word => product.terms.includes(word));
                if (!product.item.hidden) visible++;
            }
            count.textContent = `${visible} ${visible === 1 ? 'product' : 'products'}`;
            empty.hidden = visible !== 0;
        }

        category.addEventListener('change', filter);
        search.addEventListener('input', filter);
        document.getElementById('clearFilters').addEventListener('click', () => {
            category.value = 'all';
            search.value = '';
            filter();
            search.focus();
        });
        window.addEventListener('pageshow', filter);
        filter();
    }

    function showDetail(layout) {
        // Use the URL only as a lookup key. Markup comes from the local catalogue.
        const id = new URLSearchParams(location.search).get('id');
        const product = PRODUCTS.find(p => p.id === id);
        if (!product) {
            document.getElementById('pdNotFound').hidden = false;
            return;
        }
        document.title = product.name + ' | Pro Event & Exhibit Works';
        const message = encodeURIComponent(`Hi, I'm interested in ${product.name}. Could you check availability and send me a quote?`);
        // A display category can include work handled by different teams.
        const service = product.quoteService || {
            av: 'AV, Lighting & Stage Production',
            lighting: 'AV, Lighting & Stage Production',
            stage: 'AV, Lighting & Stage Production',
            exhibition: 'Booth Design & Fabrication',
            media: 'Photo & Video',
            decor: 'Event Decoration',
            entertainment: 'Event Rental',
            furniture: 'Event Rental'
        }[product.category] || 'Other / Not Sure';
        layout.innerHTML = `
            <article class="product-info">
                ${picture(product)}
                <div class="product-copy">
                    <p class="product-label">${product.categoryLabel}</p>
                    <h1>${product.name}</h1>
                    <p class="product-lead">${product.tagline}</p>
                    <div class="product-actions">
                        <a class="btn" href="contact">Get a quote</a>
                        <a class="btn outline" href="https://wa.me/60183570998" target="_blank" rel="noopener">WhatsApp us</a>
                    </div>
                    <h2>Overview</h2>
                    <p>${product.desc}</p>
                    <h2>What’s included</h2>
                    <ul>${product.includes.map(item => `<li>${item}</li>`).join('')}</ul>
                    ${product.options ? `<h2>Optional extras</h2>
                    <ul>${product.options.map(item => `<li>${item}</li>`).join('')}</ul>` : ''}
                    <h2>Specifications</h2>
                    <dl>${product.specs.map(({label, value}) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
                </div>
            </article>`;

        // Keep the same product in the header, detail and closing actions.
        const quoteUrl = `contact?product=${encodeURIComponent(product.name)}&service=${encodeURIComponent(service)}`;
        document.querySelectorAll('a.btn[href="contact"]').forEach(link => {
            link.href = quoteUrl;
        });
        document.querySelectorAll('a[href^="https://wa.me/60183570998"]').forEach(link => {
            link.href = `https://wa.me/60183570998?text=${message}`;
        });

        const others = PRODUCTS.filter(p => p.id !== id);
        const related = others.filter(p => p.category === product.category)
            .concat(others.filter(p => p.category !== product.category))
            .slice(0, 3);
        document.getElementById('pdRelatedGrid').innerHTML = related.map(card).join('');
        document.getElementById('pdRelated').hidden = related.length === 0;
    }

    const grid = document.getElementById('productGrid');
    const layout = document.getElementById('pdLayout');
    if (grid) showCatalogue(grid);
    if (layout) showDetail(layout);
})();
