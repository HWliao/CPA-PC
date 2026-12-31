import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { notifyAuthFilesChanged } from '@/features/authFiles/authFilesEvents';
import { apiClient } from '@/services/api/client';
import { authFilesApi } from '@/services/api/authFiles';
import { useNotificationStore } from '@/stores';
import { AuthJsonPasteModal } from './AuthJsonPasteModal';
import {
  convertAuthJsonInput,
  getDefaultSessionAuthFileName,
  type AuthJsonInputType,
} from './sessionAuthConverter';

type AuthJsonPasteActionProps = {
  disabled: boolean;
  onSaved: (names: string[]) => void;
};

export function AuthJsonPasteAction({ disabled, onSaved }: AuthJsonPasteActionProps) {
  const { t } = useTranslation();
  const showNotification = useNotificationStore((state) => state.showNotification);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const pending = useRef(false);

  const save = async (type: AuthJsonInputType, fileName: string, jsonText: string) => {
    if (disabled || pending.current) throw new Error(t('auth_files.paste_error_save_in_progress'));
    const revision = apiClient.getConnectionRevision();
    const json = convertAuthJsonInput(jsonText, type);
    const name = type === 'session' && fileName === 'codex-account.json'
      ? getDefaultSessionAuthFileName(json)
      : fileName;
    pending.current = true;
    setSaving(true);
    try {
      const file = new File([JSON.stringify(json)], name, { type: 'application/json' });
      const result = await authFilesApi.uploadFiles([file]);
      if (revision !== apiClient.getConnectionRevision()) return;
      if (!result.files.includes(name) || result.failed.length > 0) {
        throw new Error(t('notification.save_failed'));
      }
      onSaved([name]);
      notifyAuthFilesChanged();
      showNotification(t('auth_files.paste_success', { name }), 'success');
      setOpen(false);
    } catch (error) {
      if (revision === apiClient.getConnectionRevision()) throw error;
    } finally {
      pending.current = false;
      setSaving(false);
    }
  };

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)} disabled={disabled || saving}>
        {t('auth_files.paste_button')}
      </Button>
      <AuthJsonPasteModal
        open={open}
        saving={saving}
        disabled={disabled}
        onClose={() => setOpen(false)}
        onSave={save}
      />
    </>
  );
}
