/**
 * Odontogram - Complete Dental Chart System
 * A JavaScript library for creating interactive dental charts
 * 
 * @author Odontogram Team
 * @version 1.0.0
 */

(function(global) {
    'use strict';

    /**
     * Tooth condition types with their display properties
     */
    const CONDITION_TYPES = {
        NORMAL: {
            id: 'normal',
            name: 'Normal',
            color: '#FFFFFF',
            strokeColor: '#333333',
            description: 'Gigi sehat/normal'
        },
        CARIES: {
            id: 'caries',
            name: 'Karies',
            color: '#8B0000',
            strokeColor: '#333333',
            description: 'Karies/lubang gigi'
        },
        FILLING_AMALGAM: {
            id: 'filling_amalgam',
            name: 'Tambalan Amalgam',
            color: '#708090',
            strokeColor: '#333333',
            description: 'Tambalan amalgam (perak)'
        },
        FILLING_COMPOSITE: {
            id: 'filling_composite',
            name: 'Tambalan Komposit',
            color: '#87CEEB',
            strokeColor: '#333333',
            description: 'Tambalan komposit (sewarna gigi)'
        },
        FILLING_GIC: {
            id: 'filling_gic',
            name: 'Tambalan GIC',
            color: '#98FB98',
            strokeColor: '#333333',
            description: 'Tambalan Glass Ionomer Cement'
        },
        CROWN: {
            id: 'crown',
            name: 'Mahkota',
            color: '#FFD700',
            strokeColor: '#333333',
            description: 'Mahkota gigi/crown'
        },
        BRIDGE: {
            id: 'bridge',
            name: 'Bridge',
            color: '#FFA500',
            strokeColor: '#333333',
            description: 'Jembatan gigi'
        },
        ROOT_CANAL: {
            id: 'root_canal',
            name: 'Perawatan Saluran Akar',
            color: '#FF69B4',
            strokeColor: '#333333',
            description: 'Perawatan saluran akar (PSA)'
        },
        EXTRACTION: {
            id: 'extraction',
            name: 'Ekstraksi',
            color: '#FF0000',
            strokeColor: '#FF0000',
            description: 'Gigi dicabut',
            fullTooth: true
        },
        MISSING: {
            id: 'missing',
            name: 'Tidak Ada',
            color: '#D3D3D3',
            strokeColor: '#999999',
            description: 'Gigi tidak ada',
            fullTooth: true
        },
        IMPACTED: {
            id: 'impacted',
            name: 'Impaksi',
            color: '#9370DB',
            strokeColor: '#333333',
            description: 'Gigi impaksi',
            fullTooth: true
        },
        FRACTURED: {
            id: 'fractured',
            name: 'Fraktur',
            color: '#DC143C',
            strokeColor: '#333333',
            description: 'Gigi patah/fraktur'
        },
        SEALANT: {
            id: 'sealant',
            name: 'Sealant',
            color: '#00CED1',
            strokeColor: '#333333',
            description: 'Sealant/pelapis gigi'
        },
        VENEER: {
            id: 'veneer',
            name: 'Veneer',
            color: '#F0E68C',
            strokeColor: '#333333',
            description: 'Veneer gigi'
        },
        IMPLANT: {
            id: 'implant',
            name: 'Implan',
            color: '#4169E1',
            strokeColor: '#333333',
            description: 'Implan gigi',
            fullTooth: true
        },
        DENTURE: {
            id: 'denture',
            name: 'Gigi Tiruan',
            color: '#DDA0DD',
            strokeColor: '#333333',
            description: 'Gigi tiruan/palsu',
            fullTooth: true
        }
    };

    /**
     * Tooth surface names (for multi-surface teeth)
     */
    const SURFACES = {
        OCCLUSAL: 'occlusal',      // Permukaan kunyah (atas)
        MESIAL: 'mesial',          // Sisi ke arah garis tengah
        DISTAL: 'distal',          // Sisi menjauhi garis tengah
        BUCCAL: 'buccal',          // Sisi pipi
        LINGUAL: 'lingual',        // Sisi lidah
        LABIAL: 'labial',          // Sisi bibir (gigi depan)
        PALATAL: 'palatal',        // Sisi langit-langit (gigi atas)
        INCISAL: 'incisal'         // Tepi potong (gigi depan)
    };

    /**
     * Adult teeth numbering (FDI/ISO notation)
     * Quadrant 1: Upper Right (11-18)
     * Quadrant 2: Upper Left (21-28)
     * Quadrant 3: Lower Left (31-38)
     * Quadrant 4: Lower Right (41-48)
     */
    const ADULT_TEETH = {
        upperRight: [18, 17, 16, 15, 14, 13, 12, 11],
        upperLeft: [21, 22, 23, 24, 25, 26, 27, 28],
        lowerLeft: [31, 32, 33, 34, 35, 36, 37, 38],
        lowerRight: [48, 47, 46, 45, 44, 43, 42, 41]
    };

    /**
     * Deciduous (baby) teeth numbering (FDI/ISO notation)
     * Quadrant 5: Upper Right (55-51)
     * Quadrant 6: Upper Left (61-65)
     * Quadrant 7: Lower Left (71-75)
     * Quadrant 8: Lower Right (85-81)
     */
    const DECIDUOUS_TEETH = {
        upperRight: [55, 54, 53, 52, 51],
        upperLeft: [61, 62, 63, 64, 65],
        lowerLeft: [71, 72, 73, 74, 75],
        lowerRight: [85, 84, 83, 82, 81]
    };

    /**
     * Tooth type definitions
     */
    const TOOTH_TYPES = {
        INCISOR: 'incisor',
        CANINE: 'canine',
        PREMOLAR: 'premolar',
        MOLAR: 'molar'
    };

    /**
     * Get tooth type based on tooth number
     * @param {number} toothNumber - FDI tooth number
     * @returns {string} - Tooth type
     */
    function getToothType(toothNumber) {
        const lastDigit = toothNumber % 10;
        if (lastDigit === 1 || lastDigit === 2) return TOOTH_TYPES.INCISOR;
        if (lastDigit === 3) return TOOTH_TYPES.CANINE;
        if (lastDigit === 4 || lastDigit === 5) return TOOTH_TYPES.PREMOLAR;
        return TOOTH_TYPES.MOLAR;
    }

    /**
     * Get surfaces for a tooth based on its type and position
     * @param {number} toothNumber - FDI tooth number
     * @returns {string[]} - Array of surface names
     */
    function getToothSurfaces(toothNumber) {
        const type = getToothType(toothNumber);
        const quadrant = Math.floor(toothNumber / 10);
        const isUpper = quadrant === 1 || quadrant === 2 || quadrant === 5 || quadrant === 6;
        
        if (type === TOOTH_TYPES.INCISOR || type === TOOTH_TYPES.CANINE) {
            return [
                SURFACES.INCISAL,
                SURFACES.MESIAL,
                SURFACES.DISTAL,
                SURFACES.LABIAL,
                isUpper ? SURFACES.PALATAL : SURFACES.LINGUAL
            ];
        } else {
            return [
                SURFACES.OCCLUSAL,
                SURFACES.MESIAL,
                SURFACES.DISTAL,
                SURFACES.BUCCAL,
                isUpper ? SURFACES.PALATAL : SURFACES.LINGUAL
            ];
        }
    }

    /**
     * Odontogram Class
     * Main class for creating and managing dental charts
     */
    class Odontogram {
        /**
         * Create an Odontogram instance
         * @param {HTMLElement|string} container - Container element or selector
         * @param {Object} options - Configuration options
         */
        constructor(container, options = {}) {
            this.container = typeof container === 'string' 
                ? document.querySelector(container) 
                : container;
            
            if (!this.container) {
                throw new Error('Container element not found');
            }

            // Default options
            this.options = {
                mode: 'adult',                    // 'adult' or 'deciduous' or 'mixed'
                toothSize: 60,                    // Size of each tooth in pixels
                showLabels: true,                 // Show tooth numbers
                showLegend: true,                 // Show condition legend
                editable: true,                   // Allow editing
                defaultCondition: 'normal',       // Default condition for new selections
                onToothClick: null,               // Callback for tooth click
                onConditionChange: null,          // Callback for condition change
                onSave: null,                     // Callback for save action
                ...options
            };

            // State
            this.teethData = {};
            this.selectedTooth = null;
            this.selectedSurface = null;
            this.currentCondition = CONDITION_TYPES.NORMAL;
            this.history = [];
            this.historyIndex = -1;

            // Initialize
            this.init();
        }

        /**
         * Initialize the odontogram
         */
        init() {
            this.createStructure();
            this.initializeTeethData();
            this.renderTeeth();
            this.attachEventListeners();
            this.saveState();
        }

        /**
         * Create the HTML structure
         */
        createStructure() {
            this.container.innerHTML = '';
            this.container.classList.add('odontogram-container');

            // Create toolbar
            if (this.options.editable) {
                this.toolbar = document.createElement('div');
                this.toolbar.className = 'odontogram-toolbar';
                this.createToolbar();
                this.container.appendChild(this.toolbar);
            }

            // Create main chart area
            this.chartArea = document.createElement('div');
            this.chartArea.className = 'odontogram-chart';
            this.container.appendChild(this.chartArea);

            // Create legend
            if (this.options.showLegend) {
                this.legend = document.createElement('div');
                this.legend.className = 'odontogram-legend';
                this.createLegend();
                this.container.appendChild(this.legend);
            }

            // Create info panel
            this.infoPanel = document.createElement('div');
            this.infoPanel.className = 'odontogram-info-panel';
            this.container.appendChild(this.infoPanel);
        }

        /**
         * Create the toolbar with condition buttons
         */
        createToolbar() {
            // Condition selector
            const conditionGroup = document.createElement('div');
            conditionGroup.className = 'toolbar-group';
            
            const conditionLabel = document.createElement('span');
            conditionLabel.className = 'toolbar-label';
            conditionLabel.textContent = 'Kondisi:';
            conditionGroup.appendChild(conditionLabel);

            const conditionSelect = document.createElement('select');
            conditionSelect.className = 'condition-select';
            conditionSelect.id = 'condition-select';
            
            Object.values(CONDITION_TYPES).forEach(condition => {
                const option = document.createElement('option');
                option.value = condition.id;
                option.textContent = condition.name;
                option.style.backgroundColor = condition.color;
                conditionSelect.appendChild(option);
            });
            
            conditionSelect.addEventListener('change', (e) => {
                this.setCurrentCondition(e.target.value);
            });
            conditionGroup.appendChild(conditionSelect);
            this.toolbar.appendChild(conditionGroup);

            // Action buttons
            const actionGroup = document.createElement('div');
            actionGroup.className = 'toolbar-group';

            // Undo button
            const undoBtn = document.createElement('button');
            undoBtn.className = 'toolbar-btn';
            undoBtn.innerHTML = '↶ Undo';
            undoBtn.title = 'Undo (Ctrl+Z)';
            undoBtn.addEventListener('click', () => this.undo());
            actionGroup.appendChild(undoBtn);

            // Redo button
            const redoBtn = document.createElement('button');
            redoBtn.className = 'toolbar-btn';
            redoBtn.innerHTML = '↷ Redo';
            redoBtn.title = 'Redo (Ctrl+Y)';
            redoBtn.addEventListener('click', () => this.redo());
            actionGroup.appendChild(redoBtn);

            // Clear button
            const clearBtn = document.createElement('button');
            clearBtn.className = 'toolbar-btn toolbar-btn-warning';
            clearBtn.innerHTML = '🗑 Clear All';
            clearBtn.title = 'Hapus semua kondisi';
            clearBtn.addEventListener('click', () => this.clearAll());
            actionGroup.appendChild(clearBtn);

            this.toolbar.appendChild(actionGroup);

            // Export/Import buttons
            const exportGroup = document.createElement('div');
            exportGroup.className = 'toolbar-group';

            // Export button
            const exportBtn = document.createElement('button');
            exportBtn.className = 'toolbar-btn toolbar-btn-primary';
            exportBtn.innerHTML = '📥 Export';
            exportBtn.title = 'Export data';
            exportBtn.addEventListener('click', () => this.exportData());
            exportGroup.appendChild(exportBtn);

            // Import button
            const importBtn = document.createElement('button');
            importBtn.className = 'toolbar-btn toolbar-btn-primary';
            importBtn.innerHTML = '📤 Import';
            importBtn.title = 'Import data';
            importBtn.addEventListener('click', () => this.showImportDialog());
            exportGroup.appendChild(importBtn);

            // Print button
            const printBtn = document.createElement('button');
            printBtn.className = 'toolbar-btn';
            printBtn.innerHTML = '🖨 Print';
            printBtn.title = 'Cetak odontogram';
            printBtn.addEventListener('click', () => this.print());
            exportGroup.appendChild(printBtn);

            this.toolbar.appendChild(exportGroup);
        }

        /**
         * Create the legend panel
         */
        createLegend() {
            const title = document.createElement('h3');
            title.className = 'legend-title';
            title.textContent = 'Keterangan Kondisi';
            this.legend.appendChild(title);

            const legendGrid = document.createElement('div');
            legendGrid.className = 'legend-grid';

            Object.values(CONDITION_TYPES).forEach(condition => {
                const item = document.createElement('div');
                item.className = 'legend-item';
                item.dataset.condition = condition.id;
                
                const color = document.createElement('span');
                color.className = 'legend-color';
                color.style.backgroundColor = condition.color;
                color.style.borderColor = condition.strokeColor;
                
                const text = document.createElement('span');
                text.className = 'legend-text';
                text.textContent = condition.name;
                
                item.appendChild(color);
                item.appendChild(text);
                item.title = condition.description;
                
                item.addEventListener('click', () => {
                    this.setCurrentCondition(condition.id);
                    document.getElementById('condition-select').value = condition.id;
                });
                
                legendGrid.appendChild(item);
            });

            this.legend.appendChild(legendGrid);
        }

        /**
         * Initialize teeth data structure
         */
        initializeTeethData() {
            const teethSets = this.options.mode === 'deciduous' 
                ? DECIDUOUS_TEETH 
                : ADULT_TEETH;

            Object.values(teethSets).flat().forEach(toothNumber => {
                this.teethData[toothNumber] = {
                    number: toothNumber,
                    type: getToothType(toothNumber),
                    surfaces: {},
                    condition: CONDITION_TYPES.NORMAL.id,
                    notes: ''
                };

                // Initialize surfaces
                getToothSurfaces(toothNumber).forEach(surface => {
                    this.teethData[toothNumber].surfaces[surface] = CONDITION_TYPES.NORMAL.id;
                });
            });
        }

        /**
         * Render all teeth in the chart
         */
        renderTeeth() {
            this.chartArea.innerHTML = '';

            // Create upper jaw
            const upperJaw = document.createElement('div');
            upperJaw.className = 'jaw upper-jaw';
            
            const upperLabel = document.createElement('div');
            upperLabel.className = 'jaw-label';
            upperLabel.textContent = 'Rahang Atas';
            upperJaw.appendChild(upperLabel);

            const upperTeethRow = document.createElement('div');
            upperTeethRow.className = 'teeth-row';
            
            const teethSets = this.options.mode === 'deciduous' 
                ? DECIDUOUS_TEETH 
                : ADULT_TEETH;

            // Upper right teeth
            teethSets.upperRight.forEach(num => {
                upperTeethRow.appendChild(this.createToothElement(num, 'upper'));
            });

            // Upper left teeth
            teethSets.upperLeft.forEach(num => {
                upperTeethRow.appendChild(this.createToothElement(num, 'upper'));
            });

            upperJaw.appendChild(upperTeethRow);
            this.chartArea.appendChild(upperJaw);

            // Create divider
            const divider = document.createElement('div');
            divider.className = 'jaw-divider';
            this.chartArea.appendChild(divider);

            // Create lower jaw
            const lowerJaw = document.createElement('div');
            lowerJaw.className = 'jaw lower-jaw';

            const lowerTeethRow = document.createElement('div');
            lowerTeethRow.className = 'teeth-row';

            // Lower right teeth (reversed for proper display)
            teethSets.lowerRight.forEach(num => {
                lowerTeethRow.appendChild(this.createToothElement(num, 'lower'));
            });

            // Lower left teeth
            teethSets.lowerLeft.forEach(num => {
                lowerTeethRow.appendChild(this.createToothElement(num, 'lower'));
            });

            lowerJaw.appendChild(lowerTeethRow);
            
            const lowerLabel = document.createElement('div');
            lowerLabel.className = 'jaw-label';
            lowerLabel.textContent = 'Rahang Bawah';
            lowerJaw.appendChild(lowerLabel);

            this.chartArea.appendChild(lowerJaw);
        }

        /**
         * Create a single tooth element
         * @param {number} toothNumber - FDI tooth number
         * @param {string} jaw - 'upper' or 'lower'
         * @returns {HTMLElement} - Tooth element
         */
        createToothElement(toothNumber, jaw) {
            const tooth = document.createElement('div');
            tooth.className = 'tooth';
            tooth.dataset.number = toothNumber;
            tooth.dataset.jaw = jaw;

            // Tooth label
            if (this.options.showLabels) {
                const label = document.createElement('div');
                label.className = 'tooth-label';
                label.textContent = toothNumber;
                tooth.appendChild(label);
            }

            // Create tooth SVG
            const svgContainer = document.createElement('div');
            svgContainer.className = 'tooth-svg-container';
            svgContainer.innerHTML = this.createToothSVG(toothNumber);
            tooth.appendChild(svgContainer);

            return tooth;
        }

        /**
         * Create SVG representation of a tooth
         * @param {number} toothNumber - FDI tooth number
         * @returns {string} - SVG markup
         */
        createToothSVG(toothNumber) {
            const size = this.options.toothSize;
            const toothData = this.teethData[toothNumber];
            const type = toothData.type;
            const surfaces = getToothSurfaces(toothNumber);
            
            // Check for full tooth conditions
            const fullToothCondition = Object.values(CONDITION_TYPES).find(
                c => c.id === toothData.condition && c.fullTooth
            );

            let svg = `<svg class="tooth-svg" data-number="${toothNumber}" 
                        viewBox="0 0 ${size} ${size}" 
                        width="${size}" height="${size}">`;

            if (fullToothCondition) {
                // Draw full tooth condition
                svg += this.drawFullToothCondition(toothNumber, fullToothCondition, size);
            } else if (type === TOOTH_TYPES.INCISOR || type === TOOTH_TYPES.CANINE) {
                // Draw anterior tooth (front teeth)
                svg += this.drawAnteriorTooth(toothNumber, size, surfaces);
            } else {
                // Draw posterior tooth (back teeth)
                svg += this.drawPosteriorTooth(toothNumber, size, surfaces);
            }

            svg += '</svg>';
            return svg;
        }

        /**
         * Draw full tooth condition (extraction, missing, etc.)
         * @param {number} toothNumber - Tooth number
         * @param {Object} condition - Condition type
         * @param {number} size - SVG size
         * @returns {string} - SVG markup
         */
        drawFullToothCondition(toothNumber, condition, size) {
            const center = size / 2;
            const radius = size * 0.4;
            let svg = '';

            if (condition.id === 'extraction' || condition.id === 'missing') {
                // Draw X for extraction or gray for missing
                const color = condition.color;
                svg += `<circle cx="${center}" cy="${center}" r="${radius}" 
                        fill="${condition.id === 'missing' ? '#F5F5F5' : 'white'}" 
                        stroke="${color}" stroke-width="2"
                        class="tooth-surface" data-surface="full" data-number="${toothNumber}"/>`;
                
                // Draw X
                const offset = radius * 0.7;
                svg += `<line x1="${center - offset}" y1="${center - offset}" 
                        x2="${center + offset}" y2="${center + offset}" 
                        stroke="${color}" stroke-width="3"/>`;
                svg += `<line x1="${center + offset}" y1="${center - offset}" 
                        x2="${center - offset}" y2="${center + offset}" 
                        stroke="${color}" stroke-width="3"/>`;
            } else if (condition.id === 'impacted') {
                // Draw arrow pointing down/up for impacted tooth
                svg += `<circle cx="${center}" cy="${center}" r="${radius}" 
                        fill="${condition.color}" stroke="${condition.strokeColor}" stroke-width="2"
                        class="tooth-surface" data-surface="full" data-number="${toothNumber}"/>`;
                svg += `<text x="${center}" y="${center + 5}" text-anchor="middle" 
                        fill="white" font-size="20">⬇</text>`;
            } else if (condition.id === 'implant') {
                // Draw implant symbol
                svg += `<rect x="${center - radius * 0.3}" y="${center - radius}" 
                        width="${radius * 0.6}" height="${radius * 2}" 
                        fill="${condition.color}" stroke="${condition.strokeColor}" stroke-width="2"
                        class="tooth-surface" data-surface="full" data-number="${toothNumber}"/>`;
                svg += `<circle cx="${center}" cy="${center - radius * 0.3}" r="${radius * 0.5}" 
                        fill="white" stroke="${condition.strokeColor}" stroke-width="2"/>`;
            } else if (condition.id === 'denture') {
                // Draw denture symbol
                svg += `<rect x="${center - radius}" y="${center - radius * 0.5}" 
                        width="${radius * 2}" height="${radius}" rx="5" ry="5"
                        fill="${condition.color}" stroke="${condition.strokeColor}" stroke-width="2"
                        class="tooth-surface" data-surface="full" data-number="${toothNumber}"/>`;
                svg += `<text x="${center}" y="${center + 5}" text-anchor="middle" 
                        fill="#333" font-size="12">GT</text>`;
            }

            return svg;
        }

        /**
         * Draw anterior tooth (incisors and canines)
         * @param {number} toothNumber - Tooth number
         * @param {number} size - SVG size
         * @param {string[]} surfaces - Surface names
         * @returns {string} - SVG markup
         */
        drawAnteriorTooth(toothNumber, size, surfaces) {
            const toothData = this.teethData[toothNumber];
            const center = size / 2;
            const outerRadius = size * 0.4;
            const innerRadius = size * 0.2;
            let svg = '';

            // Background circle
            svg += `<circle cx="${center}" cy="${center}" r="${outerRadius}" 
                    fill="white" stroke="#333" stroke-width="1"/>`;

            // Draw surfaces
            surfaces.forEach((surface, index) => {
                const condition = CONDITION_TYPES[
                    Object.keys(CONDITION_TYPES).find(
                        k => CONDITION_TYPES[k].id === toothData.surfaces[surface]
                    )
                ] || CONDITION_TYPES.NORMAL;

                if (surface === 'incisal') {
                    // Center circle for incisal edge
                    svg += `<circle cx="${center}" cy="${center}" r="${innerRadius}" 
                            fill="${condition.color}" stroke="${condition.strokeColor}" stroke-width="1"
                            class="tooth-surface" data-surface="${surface}" data-number="${toothNumber}"/>`;
                } else {
                    // Outer segments
                    const surfaceAngles = {
                        mesial: 225,
                        labial: 315,
                        distal: 45,
                        lingual: 135,
                        palatal: 135
                    };
                    
                    const startAngle = surfaceAngles[surface] - 45;
                    const endAngle = surfaceAngles[surface] + 45;
                    
                    svg += this.drawArcSegment(center, center, innerRadius, outerRadius, 
                                               startAngle, endAngle, condition, surface, toothNumber);
                }
            });

            return svg;
        }

        /**
         * Draw posterior tooth (premolars and molars)
         * @param {number} toothNumber - Tooth number
         * @param {number} size - SVG size
         * @param {string[]} surfaces - Surface names
         * @returns {string} - SVG markup
         */
        drawPosteriorTooth(toothNumber, size, surfaces) {
            const toothData = this.teethData[toothNumber];
            const center = size / 2;
            const outerSize = size * 0.8;
            const innerSize = size * 0.35;
            const padding = (size - outerSize) / 2;
            let svg = '';

            // Background rectangle
            svg += `<rect x="${padding}" y="${padding}" 
                    width="${outerSize}" height="${outerSize}" 
                    fill="white" stroke="#333" stroke-width="1"/>`;

            // Draw surfaces as trapezoids
            surfaces.forEach(surface => {
                const condition = CONDITION_TYPES[
                    Object.keys(CONDITION_TYPES).find(
                        k => CONDITION_TYPES[k].id === toothData.surfaces[surface]
                    )
                ] || CONDITION_TYPES.NORMAL;

                if (surface === 'occlusal') {
                    // Center square for occlusal
                    const innerPadding = (size - innerSize) / 2;
                    svg += `<rect x="${innerPadding}" y="${innerPadding}" 
                            width="${innerSize}" height="${innerSize}" 
                            fill="${condition.color}" stroke="${condition.strokeColor}" stroke-width="1"
                            class="tooth-surface" data-surface="${surface}" data-number="${toothNumber}"/>`;
                } else {
                    // Trapezoid surfaces
                    const points = this.getTrapezoidPoints(surface, size, outerSize, innerSize, padding, center);
                    svg += `<polygon points="${points}" 
                            fill="${condition.color}" stroke="${condition.strokeColor}" stroke-width="1"
                            class="tooth-surface" data-surface="${surface}" data-number="${toothNumber}"/>`;
                }
            });

            return svg;
        }

        /**
         * Get trapezoid points for a surface
         * @param {string} surface - Surface name
         * @param {number} size - SVG size
         * @param {number} outerSize - Outer rectangle size
         * @param {number} innerSize - Inner rectangle size
         * @param {number} padding - Outer padding
         * @param {number} center - Center point
         * @returns {string} - Points string for polygon
         */
        getTrapezoidPoints(surface, size, outerSize, innerSize, padding, center) {
            const innerPadding = (size - innerSize) / 2;
            const outerLeft = padding;
            const outerRight = padding + outerSize;
            const outerTop = padding;
            const outerBottom = padding + outerSize;
            const innerLeft = innerPadding;
            const innerRight = innerPadding + innerSize;
            const innerTop = innerPadding;
            const innerBottom = innerPadding + innerSize;

            switch (surface) {
                case 'mesial':
                    return `${outerLeft},${outerTop} ${innerLeft},${innerTop} ${innerLeft},${innerBottom} ${outerLeft},${outerBottom}`;
                case 'distal':
                    return `${outerRight},${outerTop} ${innerRight},${innerTop} ${innerRight},${innerBottom} ${outerRight},${outerBottom}`;
                case 'buccal':
                    return `${outerLeft},${outerTop} ${outerRight},${outerTop} ${innerRight},${innerTop} ${innerLeft},${innerTop}`;
                case 'lingual':
                case 'palatal':
                    return `${outerLeft},${outerBottom} ${outerRight},${outerBottom} ${innerRight},${innerBottom} ${innerLeft},${innerBottom}`;
                default:
                    return '';
            }
        }

        /**
         * Draw arc segment for anterior teeth
         * @param {number} cx - Center X
         * @param {number} cy - Center Y
         * @param {number} innerR - Inner radius
         * @param {number} outerR - Outer radius
         * @param {number} startAngle - Start angle in degrees
         * @param {number} endAngle - End angle in degrees
         * @param {Object} condition - Condition type
         * @param {string} surface - Surface name
         * @param {number} toothNumber - Tooth number
         * @returns {string} - SVG path
         */
        drawArcSegment(cx, cy, innerR, outerR, startAngle, endAngle, condition, surface, toothNumber) {
            const toRad = deg => deg * Math.PI / 180;
            
            const outerStart = {
                x: cx + outerR * Math.cos(toRad(startAngle)),
                y: cy + outerR * Math.sin(toRad(startAngle))
            };
            const outerEnd = {
                x: cx + outerR * Math.cos(toRad(endAngle)),
                y: cy + outerR * Math.sin(toRad(endAngle))
            };
            const innerStart = {
                x: cx + innerR * Math.cos(toRad(endAngle)),
                y: cy + innerR * Math.sin(toRad(endAngle))
            };
            const innerEnd = {
                x: cx + innerR * Math.cos(toRad(startAngle)),
                y: cy + innerR * Math.sin(toRad(startAngle))
            };

            const path = `M ${outerStart.x} ${outerStart.y} 
                         A ${outerR} ${outerR} 0 0 1 ${outerEnd.x} ${outerEnd.y} 
                         L ${innerStart.x} ${innerStart.y} 
                         A ${innerR} ${innerR} 0 0 0 ${innerEnd.x} ${innerEnd.y} Z`;

            return `<path d="${path}" fill="${condition.color}" stroke="${condition.strokeColor}" stroke-width="1"
                    class="tooth-surface" data-surface="${surface}" data-number="${toothNumber}"/>`;
        }

        /**
         * Attach event listeners
         */
        attachEventListeners() {
            // Tooth surface click
            this.chartArea.addEventListener('click', (e) => {
                const surface = e.target.closest('.tooth-surface');
                if (surface && this.options.editable) {
                    const toothNumber = parseInt(surface.dataset.number);
                    const surfaceName = surface.dataset.surface;
                    this.handleSurfaceClick(toothNumber, surfaceName);
                }
            });

            // Tooth hover
            this.chartArea.addEventListener('mouseover', (e) => {
                const surface = e.target.closest('.tooth-surface');
                if (surface) {
                    const toothNumber = parseInt(surface.dataset.number);
                    const surfaceName = surface.dataset.surface;
                    this.showToothInfo(toothNumber, surfaceName);
                }
            });

            this.chartArea.addEventListener('mouseout', (e) => {
                const surface = e.target.closest('.tooth-surface');
                if (surface) {
                    this.hideToothInfo();
                }
            });

            // Keyboard shortcuts
            document.addEventListener('keydown', (e) => {
                if (e.ctrlKey && e.key === 'z') {
                    e.preventDefault();
                    this.undo();
                } else if (e.ctrlKey && e.key === 'y') {
                    e.preventDefault();
                    this.redo();
                }
            });
        }

        /**
         * Handle surface click
         * @param {number} toothNumber - Tooth number
         * @param {string} surfaceName - Surface name
         */
        handleSurfaceClick(toothNumber, surfaceName) {
            const toothData = this.teethData[toothNumber];
            const conditionType = Object.values(CONDITION_TYPES).find(
                c => c.id === this.currentCondition.id
            );

            if (conditionType.fullTooth) {
                // Apply to whole tooth
                toothData.condition = conditionType.id;
                // Also set all surfaces to this condition
                Object.keys(toothData.surfaces).forEach(s => {
                    toothData.surfaces[s] = conditionType.id;
                });
            } else {
                // Apply to specific surface
                if (surfaceName === 'full') {
                    // If clicking on a full tooth marker, reset to surface mode
                    toothData.condition = CONDITION_TYPES.NORMAL.id;
                    Object.keys(toothData.surfaces).forEach(s => {
                        toothData.surfaces[s] = CONDITION_TYPES.NORMAL.id;
                    });
                } else {
                    toothData.surfaces[surfaceName] = conditionType.id;
                    toothData.condition = CONDITION_TYPES.NORMAL.id;
                }
            }

            // Re-render the affected tooth
            this.updateTooth(toothNumber);
            
            // Save state for undo
            this.saveState();

            // Trigger callback
            if (typeof this.options.onConditionChange === 'function') {
                this.options.onConditionChange(toothNumber, surfaceName, conditionType);
            }
        }

        /**
         * Update a single tooth display
         * @param {number} toothNumber - Tooth number
         */
        updateTooth(toothNumber) {
            const toothElement = this.chartArea.querySelector(`[data-number="${toothNumber}"]`);
            if (toothElement) {
                const svgContainer = toothElement.querySelector('.tooth-svg-container');
                svgContainer.innerHTML = this.createToothSVG(toothNumber);
            }
        }

        /**
         * Show tooth information panel
         * @param {number} toothNumber - Tooth number
         * @param {string} surfaceName - Surface name
         */
        showToothInfo(toothNumber, surfaceName) {
            const toothData = this.teethData[toothNumber];
            const type = toothData.type;
            const quadrant = Math.floor(toothNumber / 10);
            
            const quadrantNames = {
                1: 'Kanan Atas', 2: 'Kiri Atas',
                3: 'Kiri Bawah', 4: 'Kanan Bawah',
                5: 'Kanan Atas (Susu)', 6: 'Kiri Atas (Susu)',
                7: 'Kiri Bawah (Susu)', 8: 'Kanan Bawah (Susu)'
            };

            const typeNames = {
                incisor: 'Gigi Seri',
                canine: 'Gigi Taring',
                premolar: 'Gigi Premolar',
                molar: 'Gigi Geraham'
            };

            const surfaceNames = {
                occlusal: 'Oklusal (Atas)',
                mesial: 'Mesial (Tengah)',
                distal: 'Distal (Samping)',
                buccal: 'Bukal (Pipi)',
                lingual: 'Lingual (Lidah)',
                labial: 'Labial (Bibir)',
                palatal: 'Palatal (Langit-langit)',
                incisal: 'Insisal (Tepi potong)',
                full: 'Seluruh Gigi'
            };

            const currentCondition = surfaceName === 'full' 
                ? toothData.condition 
                : toothData.surfaces[surfaceName];
            
            const conditionType = Object.values(CONDITION_TYPES).find(
                c => c.id === currentCondition
            ) || CONDITION_TYPES.NORMAL;

            this.infoPanel.innerHTML = `
                <div class="info-row"><strong>Gigi #${toothNumber}</strong></div>
                <div class="info-row">Kuadran: ${quadrantNames[quadrant]}</div>
                <div class="info-row">Jenis: ${typeNames[type]}</div>
                <div class="info-row">Permukaan: ${surfaceNames[surfaceName] || surfaceName}</div>
                <div class="info-row">
                    Kondisi: <span class="condition-badge" style="background-color: ${conditionType.color}; color: ${this.getContrastColor(conditionType.color)}">${conditionType.name}</span>
                </div>
            `;
            this.infoPanel.style.display = 'block';
        }

        /**
         * Hide tooth information panel
         */
        hideToothInfo() {
            this.infoPanel.style.display = 'none';
        }

        /**
         * Get contrasting text color for background
         * @param {string} bgColor - Background color in hex
         * @returns {string} - 'white' or 'black'
         */
        getContrastColor(bgColor) {
            const hex = bgColor.replace('#', '');
            const r = parseInt(hex.substr(0, 2), 16);
            const g = parseInt(hex.substr(2, 2), 16);
            const b = parseInt(hex.substr(4, 2), 16);
            const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
            return yiq >= 128 ? '#333333' : '#FFFFFF';
        }

        /**
         * Set current condition for painting
         * @param {string} conditionId - Condition ID
         */
        setCurrentCondition(conditionId) {
            this.currentCondition = Object.values(CONDITION_TYPES).find(
                c => c.id === conditionId
            ) || CONDITION_TYPES.NORMAL;

            // Update legend highlight
            const legendItems = this.legend.querySelectorAll('.legend-item');
            legendItems.forEach(item => {
                item.classList.toggle('active', item.dataset.condition === conditionId);
            });
        }

        /**
         * Save current state for undo/redo
         */
        saveState() {
            // Remove any redo states
            this.history = this.history.slice(0, this.historyIndex + 1);
            
            // Add current state
            this.history.push(JSON.stringify(this.teethData));
            this.historyIndex = this.history.length - 1;

            // Limit history size
            if (this.history.length > 50) {
                this.history.shift();
                this.historyIndex--;
            }
        }

        /**
         * Undo last action
         */
        undo() {
            if (this.historyIndex > 0) {
                this.historyIndex--;
                this.teethData = JSON.parse(this.history[this.historyIndex]);
                this.renderTeeth();
            }
        }

        /**
         * Redo last undone action
         */
        redo() {
            if (this.historyIndex < this.history.length - 1) {
                this.historyIndex++;
                this.teethData = JSON.parse(this.history[this.historyIndex]);
                this.renderTeeth();
            }
        }

        /**
         * Clear all conditions
         */
        clearAll() {
            if (confirm('Apakah Anda yakin ingin menghapus semua kondisi gigi?')) {
                this.initializeTeethData();
                this.renderTeeth();
                this.saveState();
            }
        }

        /**
         * Export data as JSON
         */
        exportData() {
            const data = {
                version: '1.0',
                mode: this.options.mode,
                exportDate: new Date().toISOString(),
                teeth: this.teethData
            };

            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = `odontogram_${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            
            URL.revokeObjectURL(url);
        }

        /**
         * Show import dialog
         */
        showImportDialog() {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.json';
            
            input.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        try {
                            const data = JSON.parse(event.target.result);
                            this.importData(data);
                        } catch (err) {
                            this.showToast('Error: File JSON tidak valid', 'error');
                        }
                    };
                    reader.readAsText(file);
                }
            });
            
            input.click();
        }

        /**
         * Import data from JSON
         * @param {Object} data - Imported data
         */
        importData(data) {
            if (data.teeth) {
                this.teethData = data.teeth;
                this.renderTeeth();
                this.saveState();
                this.showToast('Data berhasil diimport!', 'success');
            } else {
                this.showToast('Error: Format data tidak valid', 'error');
            }
        }

        /**
         * Print the odontogram
         */
        print() {
            const printWindow = window.open('', '_blank');
            const styles = document.querySelector('style') || document.querySelector('link[rel="stylesheet"]');
            
            printWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Odontogram - Print</title>
                    <link rel="stylesheet" href="css/odontogram.css">
                    <style>
                        body { padding: 20px; }
                        .odontogram-toolbar { display: none !important; }
                        @media print {
                            .odontogram-toolbar { display: none !important; }
                        }
                    </style>
                </head>
                <body>
                    <h1 style="text-align: center;">Odontogram</h1>
                    <p style="text-align: center;">Tanggal: ${new Date().toLocaleDateString('id-ID')}</p>
                    ${this.container.innerHTML}
                    <script>
                        setTimeout(() => { window.print(); }, 500);
                    </script>
                </body>
                </html>
            `);
            printWindow.document.close();
        }

        /**
         * Get current teeth data
         * @returns {Object} - Teeth data
         */
        getData() {
            return JSON.parse(JSON.stringify(this.teethData));
        }

        /**
         * Set teeth data
         * @param {Object} data - Teeth data to set
         */
        setData(data) {
            this.teethData = JSON.parse(JSON.stringify(data));
            this.renderTeeth();
            this.saveState();
        }

        /**
         * Get summary of conditions
         * @returns {Object} - Summary object
         */
        getSummary() {
            const summary = {
                total: 0,
                byCondition: {},
                byTooth: {}
            };

            Object.entries(this.teethData).forEach(([num, tooth]) => {
                summary.byTooth[num] = {
                    condition: tooth.condition,
                    surfaces: { ...tooth.surfaces }
                };

                // Count conditions
                Object.values(tooth.surfaces).forEach(surfaceCondition => {
                    if (surfaceCondition !== 'normal') {
                        summary.byCondition[surfaceCondition] = 
                            (summary.byCondition[surfaceCondition] || 0) + 1;
                        summary.total++;
                    }
                });

                // Count full tooth conditions
                if (tooth.condition !== 'normal') {
                    summary.byCondition[tooth.condition] = 
                        (summary.byCondition[tooth.condition] || 0) + 1;
                }
            });

            return summary;
        }

        /**
         * Show toast notification
         * @param {string} message - Message to show
         * @param {string} type - Type: 'success', 'error', or 'info'
         * @param {number} duration - Duration in milliseconds
         */
        showToast(message, type = 'info', duration = 3000) {
            // Create toast container if it doesn't exist
            let toastContainer = document.querySelector('.odontogram-toast-container');
            if (!toastContainer) {
                toastContainer = document.createElement('div');
                toastContainer.className = 'odontogram-toast-container';
                toastContainer.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 10000; display: flex; flex-direction: column; gap: 10px;';
                document.body.appendChild(toastContainer);
            }

            // Create toast element
            const toast = document.createElement('div');
            toast.className = `odontogram-toast odontogram-toast-${type}`;
            
            const bgColors = {
                success: '#28a745',
                error: '#dc3545',
                info: '#17a2b8'
            };
            
            const icons = {
                success: '✓',
                error: '✕',
                info: 'ℹ'
            };
            
            toast.style.cssText = `
                background-color: ${bgColors[type] || bgColors.info};
                color: white;
                padding: 12px 20px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                display: flex;
                align-items: center;
                gap: 10px;
                font-size: 14px;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                animation: slideIn 0.3s ease;
                max-width: 350px;
            `;
            
            toast.innerHTML = `<span style="font-size: 18px;">${icons[type] || icons.info}</span><span>${message}</span>`;
            
            // Add animation styles if not present
            if (!document.querySelector('#odontogram-toast-styles')) {
                const style = document.createElement('style');
                style.id = 'odontogram-toast-styles';
                style.textContent = `
                    @keyframes slideIn {
                        from { transform: translateX(100%); opacity: 0; }
                        to { transform: translateX(0); opacity: 1; }
                    }
                    @keyframes slideOut {
                        from { transform: translateX(0); opacity: 1; }
                        to { transform: translateX(100%); opacity: 0; }
                    }
                `;
                document.head.appendChild(style);
            }
            
            toastContainer.appendChild(toast);
            
            // Remove toast after duration
            setTimeout(() => {
                toast.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    if (toast.parentNode) {
                        toast.parentNode.removeChild(toast);
                    }
                }, 300);
            }, duration);
        }

        /**
         * Destroy the odontogram instance
         */
        destroy() {
            this.container.innerHTML = '';
            this.container.classList.remove('odontogram-container');
        }
    }

    // Export to global scope
    global.Odontogram = Odontogram;
    global.OdontogramConditions = CONDITION_TYPES;
    global.OdontogramSurfaces = SURFACES;

})(typeof window !== 'undefined' ? window : this);
