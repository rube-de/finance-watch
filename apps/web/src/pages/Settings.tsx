import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { useTheme } from '@/components/theme-provider'
import { useSettingsStore } from '@/stores/settingsStore'
import { Moon, Sun, Monitor, Download, Upload, Trash2 } from 'lucide-react'

export default function Settings() {
  const { theme, setTheme: setThemeProvider } = useTheme()
  
  const {
    baseCurrency,
    language,
    dateFormat,
    notifications,
    privacy,
    dataManagement,
    setTheme,
    setBaseCurrency,
    setLanguage,
    setDateFormat,
    setNotificationSetting,
    setPrivacySetting,
    setDataManagementSetting,
    resetSettings,
  } = useSettingsStore()

  const handleThemeChange = (value: string) => {
    const newTheme = value as 'light' | 'dark' | 'system'
    setTheme(newTheme)
    setThemeProvider(newTheme)
  }

  const handleExportData = () => {
    // Placeholder for export functionality
    alert('Export functionality will be implemented with the backend')
  }

  const handleImportData = () => {
    // Placeholder for import functionality
    alert('Import functionality will be implemented with the backend')
  }

  const handleDeleteAllData = () => {
    if (window.confirm('Are you sure you want to delete all data? This action cannot be undone.')) {
      // Placeholder for delete functionality
      alert('Delete functionality will be implemented with the backend')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your application preferences and account settings
        </p>
      </div>

      {/* Appearance Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Customize how the application looks and feels
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="theme">Theme</Label>
            <Select value={theme} onValueChange={handleThemeChange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">
                  <div className="flex items-center space-x-2">
                    <Sun className="h-4 w-4" />
                    <span>Light</span>
                  </div>
                </SelectItem>
                <SelectItem value="dark">
                  <div className="flex items-center space-x-2">
                    <Moon className="h-4 w-4" />
                    <span>Dark</span>
                  </div>
                </SelectItem>
                <SelectItem value="system">
                  <div className="flex items-center space-x-2">
                    <Monitor className="h-4 w-4" />
                    <span>System</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="currency">Default Currency</Label>
            <Select value={baseCurrency} onValueChange={setBaseCurrency}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD ($)</SelectItem>
                <SelectItem value="EUR">EUR (€)</SelectItem>
                <SelectItem value="GBP">GBP (£)</SelectItem>
                <SelectItem value="JPY">JPY (¥)</SelectItem>
                <SelectItem value="CAD">CAD (C$)</SelectItem>
                <SelectItem value="AUD">AUD (A$)</SelectItem>
                <SelectItem value="CHF">CHF (Fr)</SelectItem>
                <SelectItem value="CNY">CNY (¥)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="language">Language</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="fr">Français</SelectItem>
                <SelectItem value="de">Deutsch</SelectItem>
                <SelectItem value="it">Italiano</SelectItem>
                <SelectItem value="pt">Português</SelectItem>
                <SelectItem value="ja">日本語</SelectItem>
                <SelectItem value="zh">中文</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dateFormat">Date Format</Label>
            <Select value={dateFormat} onValueChange={setDateFormat}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Configure when and how you receive notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="transaction-notifications">Transaction Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Get notified when new transactions are added
              </p>
            </div>
            <Switch 
              id="transaction-notifications" 
              checked={notifications.transactions}
              onCheckedChange={(checked) => setNotificationSetting('transactions', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="budget-alerts">Budget Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Receive alerts when approaching budget limits
              </p>
            </div>
            <Switch 
              id="budget-alerts" 
              checked={notifications.budgetAlerts}
              onCheckedChange={(checked) => setNotificationSetting('budgetAlerts', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="bill-reminders">Bill Reminders</Label>
              <p className="text-sm text-muted-foreground">
                Get reminders for upcoming bill payments
              </p>
            </div>
            <Switch 
              id="bill-reminders" 
              checked={notifications.billReminders}
              onCheckedChange={(checked) => setNotificationSetting('billReminders', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="weekly-summary">Weekly Summary</Label>
              <p className="text-sm text-muted-foreground">
                Receive a weekly financial summary email
              </p>
            </div>
            <Switch 
              id="weekly-summary" 
              checked={notifications.weeklySummary}
              onCheckedChange={(checked) => setNotificationSetting('weeklySummary', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Privacy & Security */}
      <Card>
        <CardHeader>
          <CardTitle>Privacy & Security</CardTitle>
          <CardDescription>
            Manage your privacy and security preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="auto-lock">Auto-lock Application</Label>
              <p className="text-sm text-muted-foreground">
                Automatically lock the app after inactivity
              </p>
            </div>
            <Switch 
              id="auto-lock" 
              checked={privacy.autoLock}
              onCheckedChange={(checked) => setPrivacySetting('autoLock', checked)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="session-timeout">Session Timeout</Label>
            <Select 
              value={privacy.sessionTimeout.toString()} 
              onValueChange={(value) => setPrivacySetting('sessionTimeout', parseInt(value))}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select timeout" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 minutes</SelectItem>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="60">1 hour</SelectItem>
                <SelectItem value="120">2 hours</SelectItem>
                <SelectItem value="240">4 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium">Change Password</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Update your account password for better security
              </p>
              <Button variant="outline" size="sm">
                Change Password
              </Button>
            </div>

            <div>
              <h4 className="text-sm font-medium">Two-Factor Authentication</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Add an extra layer of security to your account
              </p>
              <Button variant="outline" size="sm">
                Enable 2FA
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
          <CardDescription>
            Manage your data and backup preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="auto-backup">Automatic Backups</Label>
              <p className="text-sm text-muted-foreground">
                Automatically backup your data daily
              </p>
            </div>
            <Switch 
              id="auto-backup" 
              checked={dataManagement.autoBackup}
              onCheckedChange={(checked) => setDataManagementSetting('autoBackup', checked)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="backup-location">Backup Location</Label>
            <div className="flex space-x-2">
              <Input
                id="backup-location"
                placeholder="/path/to/backup/folder"
                className="flex-1"
                value={dataManagement.backupLocation}
                onChange={(e) => setDataManagementSetting('backupLocation', e.target.value)}
              />
              <Button variant="outline" size="sm">
                Browse
              </Button>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium">Export Data</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Download all your financial data as JSON
              </p>
              <Button variant="outline" size="sm" onClick={handleExportData} className="gap-2">
                <Download className="h-4 w-4" />
                Export All Data
              </Button>
            </div>

            <div>
              <h4 className="text-sm font-medium">Import Data</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Import financial data from a JSON file
              </p>
              <Button variant="outline" size="sm" onClick={handleImportData} className="gap-2">
                <Upload className="h-4 w-4" />
                Import Data
              </Button>
            </div>

            <div>
              <h4 className="text-sm font-medium text-red-600">Danger Zone</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Permanently delete all your data. This action cannot be undone.
              </p>
              <Button variant="destructive" size="sm" onClick={handleDeleteAllData} className="gap-2">
                <Trash2 className="h-4 w-4" />
                Delete All Data
              </Button>
            </div>

            <Separator />

            <div>
              <h4 className="text-sm font-medium">Reset Settings</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Reset all settings to their default values
              </p>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => {
                  if (window.confirm('Are you sure you want to reset all settings to defaults?')) {
                    resetSettings()
                  }
                }}
              >
                Reset Settings
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}