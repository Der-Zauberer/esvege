
const defautColorProperties = {
    colors: {
        name: 'Colors',
        fields: {
            fill: {
                name: 'Fill Color',
                getter: (element) => element.getAttribute('fill'),
                setter: (element, fill) => element.setAttribute('fill', fill)
            },
            stroke: {
                name: 'Stroke Color',
                getter: (element) => element.getAttribute('stroke'),
                setter: (element, width) => element.setAttribute('stroke', width)
            }
        }
    }
}

const defaultStrokeProperties = {
    stroke: {
        name: 'Stroke',
        fields: {
            width: {
                name: 'Width',
                getter: (element) => element.getAttribute('stroke-width'),
                setter: (element, width) => element.setAttribute('stroke-width', width)
            },
            dasharray: {
                name: 'Dasharray',
                getter: (element) => element.getAttribute('stroke-dasharray'),
                setter: (element, dasharray) => element.setAttribute('stroke-dasharray', dasharray)
            },
            linecap: {
                name: 'Linecap',
                getter: (element) => element.getAttribute('stroke-linecap'),
                setter: (element, linecap) => element.setAttribute('stroke-linecap', linecap)
            },
            linejoin: {
                name: 'Linejoin',
                getter: (element) => element.getAttribute('stroke-linejoin'),
                setter: (element, linejoin) => element.setAttribute('stroke-linejoin', linejoin)
            }
        }
    }
}

const tools = {
    rect: {
        name: 'Rect',
        icon: 'rect',
        properties: {
            dimensions: {
                name: 'Dimensions',
                fields: {
                    x: {
                        name: 'X',
                        attributes: { type: 'number', step: 'any' },
                        getter: (element) => element.getAttribute('x'),
                        setter: (element, x) => element.setAttribute('x', x)
                    },
                    y: {
                        name: 'Y',
                        attributes: { type: 'number', step: 'any' },
                        getter: (element) => element.getAttribute('y'),
                        setter: (element, y) => element.setAttribute('y', y)
                    },
                    height: {
                        name: 'Height',
                        attributes: { type: 'number', step: 'any' },
                        getter: (element) => element.getAttribute('height'),
                        setter: (element, height) => element.setAttribute('height', height)
                    },
                    width: {
                        name: 'Width',
                        attributes: { type: 'number', step: 'any' },
                        getter: (element) => element.getAttribute('width'),
                        setter: (element, width) => element.setAttribute('width', width)
                    },
                }
            },
            ...defautColorProperties,
            ...defaultStrokeProperties
        },
        create: dimensions => {
            element = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
            element.setAttribute('x', dimensions.x)
            element.setAttribute('y', dimensions.y)
            element.setAttribute('width', 0)
            element.setAttribute('height', 0)
            element.setAttribute('fill', 'red')
            element.setAttribute('stroke', 'blue')
            return element
        },
        resize: move => {
            if (move.current.x < move.original.x) move.element.setAttribute('x', move.current.x)
            move.element.setAttribute('width', Math.abs(move.current.x - move.original.x))
            if (move.current.y < move.original.y) move.element.setAttribute('y', move.current.y)
            move.element.setAttribute('height', Math.abs(move.current.y - move.original.y))
        },
        move: move => {
            move.element.setAttribute('x', Number(move.element.getAttribute('x')) + move.current.x - move.last.x)
            move.element.setAttribute('y', Number(move.element.getAttribute('y')) + move.current.y - move.last.y)
        }
    },
    circle: {
        name: 'Circle',
        icon: 'circle',
        properties: {
            dimensions: {
                name: 'Dimensions',
                fields: {
                    x: {
                        name: 'X',
                        attributes: { type: 'number', step: 'any' },
                        getter: (element) => element.getAttribute('cx'),
                        setter: (element, x) => element.setAttribute('cx', x)
                    },
                    y: {
                        name: 'Y',
                        attributes: { type: 'number', step: 'any' },
                        getter: (element) => element.getAttribute('cy'),
                        setter: (element, y) => element.setAttribute('cy', y)
                    },
                    radius: {
                        name: 'Radius',
                        attributes: { type: 'number', step: 'any' },
                        getter: (element) => element.getAttribute('r'),
                        setter: (element, r) => element.setAttribute('r', r)
                    }
                }
            },
            ...defautColorProperties,
            ...defaultStrokeProperties
        },
        create: dimensions => {
            element = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
            element.setAttribute('cx', dimensions.x)
            element.setAttribute('cy', dimensions.y)
            element.setAttribute('r', 0)
            element.setAttribute('fill', 'red')
            element.setAttribute('stroke', 'blue')
            return element
        },
        resize: move => {
            if (move.current.x < move.original.x) move.element.setAttribute('cx', move.current.x)
            if (move.current.y < move.original.y) move.element.setAttribute('cy', move.current.y)
            move.element.setAttribute('r', (move.current.x - move.original.x) + Math.abs(move.current.y - move.original.y) / 2)
        },
        move: move => {
            move.element.setAttribute('cx', Number(move.element.getAttribute('cx')) + move.current.x - move.last.x)
            move.element.setAttribute('cy', Number(move.element.getAttribute('cy')) + move.current.y - move.last.y)
        }
    },
    path: {
        name: 'Path',
        icon: 'path',
        properties: {
            path: {
                name: 'Path',
                fields: {
                    path: {
                        name: 'Path',
                        attributes: {
                            type: 'textarea'
                        },
                        getter: (element) => element.getAttribute('d'),
                        setter: (element, path) => element.setAttribute('d', path)
                    }
                }
            },
            colors: {
                name: 'Colors',
                fields: {
                    fill: {
                        name: 'Fill Color',
                        getter: (element) => element.getAttribute('fill'),
                        setter: (element, fill) => element.setAttribute('fill', fill)
                    },
                    stroke: {
                        name: 'Stroke Color',
                        getter: (element) => element.getAttribute('stroke'),
                        setter: (element, width) => element.setAttribute('stroke', width)
                    }
                }
            },
            stroke: {
                name: 'Stroke',
                fields: {
                    width: {
                        name: 'Width',
                        getter: (element) => element.getAttribute('stroke-width'),
                        setter: (element, width) => element.setAttribute('stroke-width', width)
                    },
                    dasharray: {
                        name: 'Dasharray',
                        getter: (element) => element.getAttribute('stroke-dasharray'),
                        setter: (element, dasharray) => element.setAttribute('stroke-dasharray', dasharray)
                    },
                    linecap: {
                        name: 'Linecap',
                        getter: (element) => element.getAttribute('stroke-linecap'),
                        setter: (element, linecap) => element.setAttribute('stroke-linecap', linecap)
                    },
                    linejoin: {
                        name: 'Linejoin',
                        getter: (element) => element.getAttribute('stroke-linejoin'),
                        setter: (element, linejoin) => element.setAttribute('stroke-linejoin', linejoin)
                    }
                }
            }
        },
        create: dimensions => {
            element = document.createElementNS('http://www.w3.org/2000/svg', 'path')
            element.setAttribute('fill', 'red')
            element.setAttribute('stroke', 'blue')
            return element
        },
        resize: move => {},
        move: move => {}
    }
}

let editor
let toolbar
let layer
let viewport
let options
document.addEventListener('readystatechange', event => {
    if (event.target.readyState === 'interactive') {
        editor = new SvgEditor()
        toolbar = document.querySelector('svg-toolbar.tools__main')
        layer = document.querySelector('svg-layer.layer')
        viewport = document.querySelector('#viewport')
        options = document.querySelector('svg-options.options')
    }
})

class SvgEditor {

    #svg
    #height
    #width

    #element
    #draw

    #animation = false

    createSVG(event) {
        event.preventDefault()
        const form = new FormData(event.target)

        this.#height = form.get('height')
        this.#width = form.get('width')
        
        this.#svg = viewport.createSvg(this.#height, this.#width)
        layer.svg = this.#svg
        options.svg = this.#svg

        this.#svg.addEventListener('pointerdown', event => {
            event.preventDefault()
            this.#draw = { original: this.#getPoint(event), last: this.#getPoint(event) }
            if (!toolbar.tool) {
                this.selectElement(event.target !== this.#svg ? event.target : undefined)
            } else {
                const element = toolbar.tool.create({ x: this.#draw.original.x, y: this.#draw.original.y })
                this.#svg.appendChild(element)
                this.selectElement(element)
                this.changeElement(element)
                this.updateStructure()
            }
        })

        this.#svg.addEventListener('pointermove', event => {
            event.preventDefault()
            if (!this.#draw || !this.#element || this.#animation) return
            this.#animation = true
            requestAnimationFrame(() => {
                if (!this.#draw || !this.#element) return
                const point = this.#getPoint(event)
                if (!toolbar.tool) {
                    tools[this.#element.tagName.toLowerCase()]?.move({
                        element: this.#element,
                        original: { x: this.#draw.original.x, y: this.#draw.original.y },
                        last: { x: this.#draw.last.x, y: this.#draw.last.y },
                        current: { x: point.x, y: point.y }
                    })
                } else {
                    toolbar.tool.resize({
                        element: this.#element,
                        original: { x: this.#draw.original.x, y: this.#draw.original.y },
                        last: { x: this.#draw.last.x, y: this.#draw.last.y },
                        current: { x: point.x, y: point.y }
                    })
                }
                this.#draw.last = point
                this.changeElement(this.#element)
                this.#animation = false
            })
        })

        this.#svg.addEventListener('pointerup', event => {
            event.preventDefault()
            this.#draw = undefined
            this.#animation = false
        })

       document.addEventListener('keydown', event => {
            if (event.key !== 'Delete' || !this.#element) return
            this.#svg.removeChild(this.#element)
            this.#element = undefined
            this.selectElement()
            this.updateStructure()
        })
    }

    selectElement(element) {
        this.#element?.removeAttribute('selected')
        this.#element = element
        this.#element?.setAttribute('selected', 'true')
        layer.selectLayer(element)
        options.element = element
    }

    changeElement(element) {
        options.updateElement()
    }

    updateStructure() {
        layer.updateLayer()
    }

    #getPoint(event) {
        const rect = this.#svg.getBoundingClientRect()
        const scaleX = rect.width / this.#height
        const scaleY = rect.height / this.#width
        return { x: Math.round((event.clientX - rect.left) / scaleX), y: Math.round((event.clientY - rect.top) / scaleY) }
    }

    download() {
        const data = new XMLSerializer().serializeToString(this.#svg)
        const url = URL.createObjectURL(new Blob([data], { type: 'image/svg+xml' }))
        const a = document.createElement('a')
        a.href = url
        a.download = 'logo.svg'
        a.click()
        URL.revokeObjectURL(url)
    }

}

class SvgToolbarComponent extends SwdComponent {

    #tool
    #tools = new Map()

    #selected

    swdAfterRendered() {
        const button = this.#createButton('cursor', button => {
            this.#selected?.removeAttribute('selected')
            this.#selected = button
            this.#selected?.setAttribute('selected', 'true')
            this.#tool = undefined
        })
        button.click()
        this.appendChild(button)
        for (let tool of Object.values(tools)) {
            const button = this.#createButton(tool.icon, button => {
                this.#selected?.removeAttribute('selected')
                this.#selected = button
                this.#selected?.setAttribute('selected', 'true')
                this.#tool = tool
            })
            this.appendChild(button)
            this.#tools.set(tool, button)
        }
    }

    #createButton(name, onclick) {
        const button = document.createElement('button')
        button.innerHTML = `<swd-icon class="${name}-icon"></swd-icon>`
        button.classList.add('ghost')
        button.onclick = () => onclick(button)
        return button
    }

    set tool(tool) {
        const newTool = this.#tools.get(tool)
        if (!newTool) {
            this.#tool = undefined
            this.children[0].click()
        } else {
            this.#tool = tool
            newTool.click() 
        }
        
    }

    get tool() {
        return this.#tool
    }

}

class SvgLayerComponent extends SwdComponent {

    #svg
    #selected

    #layer = new Map()

    set svg(svg) {
        this.#svg = svg
        this.updateLayer()
    }

    get svg() {
        return this.#svg
    }

    selectLayer(element) {
        this.#selected?.removeAttribute('selected')
        this.#selected = this.#layer.get(element)
        this.#selected?.setAttribute('selected', 'true')
    }

    updateLayer() {
        this.#selected = undefined
        this.innerHTML = ''
        this.#layer.clear()
        for (const element of this.#svg.children) {
            const button = this.#createButton(element)
            if (element.hasAttribute('selected')) button.setAttribute('selected', 'true')
            this.appendChild(button)
            this.#layer.set(element, button)
        }
    }

    #createButton(element) {
        const button = document.createElement('button')
        const tool = tools[element.tagName.toLowerCase()]
        button.innerHTML = `<swd-icon class="${tool.icon}-icon"></swd-icon> ${tool.name}`
        button.classList.add('ghost')
        button.onclick = () => {
            editor.selectElement(element)
            button.blur()
        }
        return button
    }

}

class SvgViewportComponent extends SwdComponent {

    #board
    #svg

    #height = 0
    #width = 0
    #zoom = 1

    swdAfterRendered() {
        this.#board = this.querySelector('.viewport__board')
        this.swdRegisterManagedEvent(this, 'wheel', event => this.#zoomSVG(event))
    }

    createSvg(height, width) {
        this.querySelector('button').setAttribute('hidden', true)
        this.#board.removeAttribute('hidden')

        this.#svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        this.#svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
        this.#svg.setAttribute('viewBox', `0 0 ${height} ${width}`)
        this.#svg.setAttribute('height', '100%')
        this.#svg.style['aspect-ratio'] = `${height} / ${width}`
        this.#board.appendChild(this.#svg)
        this.#height = height
        this.#width = width
        return this.#svg
    }

    #zoomSVG(event) {
        event.preventDefault()
        if (!this.#svg) return
        const delta = 0.1
        this.#zoom += event.deltaY < 0 ? delta : -delta
        this.#zoom = Math.min(Math.max(0.2, this.#zoom), 5)
        this.#board.style.transform = `scale(${this.#zoom})`
    }

}

class SvgOptionsComponent extends SwdComponent {

    #element
    #inputs = []

    set element(element) {
        this.#element = element
        this.innerHTML = ''
        this.#inputs = []
        if (!this.element) return

        const tool = tools[this.#element.tagName.toLowerCase()]
        if (!tool) return
        for (const property of Object.values(tool.properties)) {
            const headline = document.createElement('h6')
            headline.innerText = property.name
            this.appendChild(headline)
            for (const field of Object.values(property.fields)) {
                const swdInput = document.createElement('swd-input')
                const label = document.createElement('label')
                label.innerText = field.name
                label.setAttribute('for', `options-input-${field.name.toLowerCase()}`)
                const input = document.createElement(field.attributes?.type === 'textarea' ? 'textarea' : 'input')
                input.setAttribute('id', `options-input-${field.name.toLowerCase()}`)
                input.value = field.getter(element)
                this.#inputs.push(() => input.value = field.getter(element))
                input.oninput = event => field.setter(element, event.target.value)
                if (field.attributes) {
                        for (const [name, value] of Object.entries(field.attributes)) {
                        input.setAttribute(name, value)
                    }
                }
                swdInput.appendChild(label)
                swdInput.appendChild(input)
                this.appendChild(swdInput)
            }
        }
        
    }

    updateElement() {
        this.#inputs.forEach(update => update())
    }

    get element() {
        return this.#element
    }

}

customElements.define('svg-toolbar', SvgToolbarComponent)
customElements.define('svg-layer', SvgLayerComponent)
customElements.define('svg-viewport', SvgViewportComponent)
customElements.define('svg-options', SvgOptionsComponent)