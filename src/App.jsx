import { useEffect, useState } from 'react'
import './App.css'

const initialFormData = {
  id_cliente: '',
  marca: '',
  modelo: '',
  ano_fabricacao: '',
  placa: '',
  cor: '',
  tipo_veiculo: '',
}

const vehicleTypes = [
  ['compacto', 'Compacto'],
  ['sedã', 'Sedã'],
  ['SUV', 'SUV/Esportivo'],
  ['pickup', 'Camionete/Pickup'],
  ['minibus', 'Van/Minibus/Furgão'],
  ['moto', 'Moto'],
  ['outros', 'Outros'],
]

function getValidationErrors(formData) {
  const errors = {}

  Object.entries(formData).forEach(([name, value]) => {
    if (!value.trim()) {
      errors[name] = 'Campo obrigatório.'
    } else {
      errors[name] = ''
    }
  })

  return errors
}

function App() {
  const [formData, setFormData] = useState(initialFormData)
  const [touchedFields, setTouchedFields] = useState({})
  const [isFormValid, setIsFormValid] = useState(false)
  const [postRequest, setPostRequest] = useState(null)
  const errors = getValidationErrors(formData)

  useEffect(() => {
    const validationErrors = getValidationErrors(formData)

    setIsFormValid(
      Object.values(validationErrors).every((error) => error === ''),
    )
  }, [formData])

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
    setTouchedFields((currentFields) => ({ ...currentFields, [name]: true }))
    setPostRequest(null)
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!isFormValid) {
      return
    }

    setPostRequest({
      method: 'POST',
      url: '/api/veiculos',
      body: {
        ...formData,
        id_cliente: Number(formData.id_cliente),
        ano_fabricacao: Number(formData.ano_fabricacao),
      },
    })
  }

  function renderError(name) {
    if (!touchedFields[name] || !errors[name]) {
      return null
    }

    return <span className="field-error">{errors[name]}</span>
  }

  return (
    <main className="page">
      <section className="form-card">
        <p className="eyebrow">Sistema Norteador</p>
        <h1>Cadastro de veículo</h1>
        <p className="intro">Preencha os dados do veículo para preparar o cadastro.</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="id_cliente">ID Cliente</label>
              <input
                id="id_cliente"
                name="id_cliente"
                type="number"
                step="1"
                value={formData.id_cliente}
                onChange={handleChange}
                aria-invalid={Boolean(touchedFields.id_cliente && errors.id_cliente)}
                aria-describedby="id_cliente-error"
                required
              />
              <span id="id_cliente-error">{renderError('id_cliente')}</span>
            </div>

            <div className="field">
              <label htmlFor="marca">Marca</label>
              <input
                id="marca"
                name="marca"
                type="text"
                value={formData.marca}
                onChange={handleChange}
                aria-invalid={Boolean(touchedFields.marca && errors.marca)}
                aria-describedby="marca-error"
                required
              />
              <span id="marca-error">{renderError('marca')}</span>
            </div>

            <div className="field">
              <label htmlFor="modelo">Modelo</label>
              <input
                id="modelo"
                name="modelo"
                type="text"
                value={formData.modelo}
                onChange={handleChange}
                aria-invalid={Boolean(touchedFields.modelo && errors.modelo)}
                aria-describedby="modelo-error"
                required
              />
              <span id="modelo-error">{renderError('modelo')}</span>
            </div>

            <div className="field">
              <label htmlFor="ano_fabricacao">Ano de fabricação</label>
              <input
                id="ano_fabricacao"
                name="ano_fabricacao"
                type="number"
                step="1"
                placeholder="Ex.: 2024"
                value={formData.ano_fabricacao}
                onChange={handleChange}
                aria-invalid={Boolean(
                  touchedFields.ano_fabricacao && errors.ano_fabricacao,
                )}
                aria-describedby="ano_fabricacao-error"
                required
              />
              <span id="ano_fabricacao-error">
                {renderError('ano_fabricacao')}
              </span>
            </div>

            <div className="field">
              <label htmlFor="placa">Placa</label>
              <input
                id="placa"
                name="placa"
                type="text"
                value={formData.placa}
                onChange={handleChange}
                aria-invalid={Boolean(touchedFields.placa && errors.placa)}
                aria-describedby="placa-error"
                required
              />
              <span id="placa-error">{renderError('placa')}</span>
            </div>

            <div className="field">
              <label htmlFor="cor">Cor</label>
              <input
                id="cor"
                name="cor"
                type="text"
                value={formData.cor}
                onChange={handleChange}
                aria-invalid={Boolean(touchedFields.cor && errors.cor)}
                aria-describedby="cor-error"
                required
              />
              <span id="cor-error">{renderError('cor')}</span>
            </div>
          </div>

          <fieldset className="vehicle-types">
            <legend>Tipo de veículo</legend>
            <div className="radio-grid">
              {vehicleTypes.map(([value, label]) => (
                <label className="radio-option" key={value}>
                  <input
                    type="radio"
                    name="tipo_veiculo"
                    value={value}
                    checked={formData.tipo_veiculo === value}
                    onChange={handleChange}
                    required
                  />
                  {label}
                </label>
              ))}
            </div>
            {renderError('tipo_veiculo')}
          </fieldset>

          <button type="submit" disabled={!isFormValid}>
            Salvar
          </button>
        </form>

        {postRequest && (
          <section className="request-preview" aria-live="polite">
            <h2>Requisição preparada</h2>
            <p>Exemplo de requisição; nenhum backend foi chamado.</p>
            <pre>
              {`${postRequest.method} ${postRequest.url}\n\n${JSON.stringify(postRequest.body, null, 2)}`}
            </pre>
          </section>
        )}
      </section>
    </main>
  )
}

export default App
