import { useEffect, useState } from 'react'
import axios from 'axios'
import {
  Box,
  Button,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
  Paper,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material'

const BACKEND_URL = 'http://localhost:3000'

interface Field {
  id: string
  name: string
  label: string
  type: string
  required?: boolean
}

interface StepConfig {
  id: string
  title: string
  fields: Field[]
}

interface Config {
  steps: StepConfig[]
}

export default function App() {
  const [config, setConfig] = useState<Config | null>(null)
  const [activeStep, setActiveStep] = useState(0)
  const [form, setForm] = useState<Record<string, any>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState(true)
  const [submittedId, setSubmittedId] = useState<string | null>(null)

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/designer/config`)
      .then(res => setConfig(res.data))
      .catch(() => setConfig({ steps: [] }))
      .finally(() => setLoading(false))
  }, [])

  const handleChange = (name: string, value: string) => {
    setForm({ ...form, [name]: value })
    setTouched({ ...touched, [name]: true })
  }

  const isFieldError = (field: Field) => {
    if (!field.required) return false
    return touched[field.name] && (!form[field.name] || form[field.name].toString().trim() === '')
  }

  const currentStepFields = config?.steps[activeStep]?.fields || []

  const isCurrentStepValid = !currentStepFields.some(
    f => f.required && (!form[f.name] || form[f.name].toString().trim() === '')
  )

  const isAllStepsValid = !config?.steps.flatMap(s => s.fields).some(
    f => f.required && (!form[f.name] || form[f.name].toString().trim() === '')
  )

  const handleNext = () => {
    setActiveStep(prev => prev + 1)
  }

  const handleBack = () => setActiveStep(prev => prev - 1)

  const handleSubmit = async () => {
    if (!isAllStepsValid) {
      alert('Please fill all required fields before submitting.')
      return
    }

    try {
      if (!form.userId || !form.policyNumber) {
        alert('Please fill in your User ID and Policy Number!')
        return
      }

      const res = await axios.post(`${BACKEND_URL}/claims`, {
        userId: form.userId,
        policyNumber: form.policyNumber,
        data: form,
      })

      setSubmittedId(res.data.id)
    } catch (err) {
      console.error('Error submitting claim:', err)
      alert('Failed to submit claim. Please try again.')
    }
  }

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    )
  }

  if (submittedId) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Paper elevation={3} sx={{ p: 4, textAlign: 'center', width: 400 }}>
          <Typography variant="h5" gutterBottom>
            Claim Submitted!
          </Typography>
          <Typography>Your Claim ID:</Typography>
          <Typography variant="h6" sx={{ mt: 1, fontWeight: 600 }}>
            {submittedId}
          </Typography>
        </Paper>
      </Box>
    )
  }


  if (!config?.steps?.length) {
    return (
      <Typography align="center" sx={{ mt: 10 }}>
        ⚠️ No form steps defined in Designer Config
      </Typography>
    )
  }

  // Add a virtual "Review" step at the end
  const isReviewStep = activeStep === config.steps.length
  const totalSteps = config.steps.length + 1

  return (
    <Box sx={{ width: '100%', maxWidth: 600, mx: 'auto', mt: 5 }}>
      <Paper elevation={4} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom textAlign="center">
          Insurance Claim Form
        </Typography>

        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 3 }}>
          {config.steps.map(step => (
            <Step key={step.id}><StepLabel>{step.title}</StepLabel></Step>
          ))}
          <Step><StepLabel>Review</StepLabel></Step>
        </Stepper>

        {!isReviewStep ? (
          <Box sx={{ mt: 2 }}>
            <Typography variant="h6" gutterBottom>{config.steps[activeStep].title}</Typography>
            {currentStepFields.map(field => (
              <Box key={field.id} sx={{ mb: 2 }}>
                <TextField
                  fullWidth
                  variant="outlined"
                  label={field.label}
                  type={field.type === 'textarea' ? 'text' : field.type}
                  multiline={field.type === 'textarea'}
                  rows={field.type === 'textarea' ? 3 : 1}
                  value={form[field.name] || ''}
                  onChange={e => handleChange(field.name, e.target.value)}
                  error={isFieldError(field)}
                  helperText={isFieldError(field) ? `${field.label} is required` : ''}
                />
              </Box>
            ))}
          </Box>
        ) : (
          <Box sx={{ mt: 2 }}>
            <Typography variant="h6" gutterBottom>Review Your Information</Typography>
            <List>
              {Object.entries(form).map(([key, value]) => (
                <div key={key}>
                  <ListItem>
                    <ListItemText primary={key} secondary={value?.toString()} />
                  </ListItem>
                  <Divider />
                </div>
              ))}
            </List>
          </Box>
        )}

        <Box display="flex" justifyContent="space-between" mt={4}>
          <Button disabled={activeStep === 0} onClick={handleBack} variant="outlined" color="secondary">
            Back
          </Button>

          {isReviewStep ? (
            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit}
              disabled={!isAllStepsValid}
            >
              Submit
            </Button>
          ) : (
            <Button
              variant="contained"
              color="primary"
              onClick={handleNext}
              disabled={!isCurrentStepValid}
            >
              Next
            </Button>
          )}
        </Box>
      </Paper>
    </Box>
  )
}
