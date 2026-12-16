'use client'

import React, { useState, useSyncExternalStore } from 'react'
import type { SiteSection } from '~/payload-types'
import { RichText } from './RichText'
import { Chip } from './ui/Chip'

interface Props {
  frontAlert?: SiteSection | null
}

const emptySubscribe = () => () => {}

export const FrontAlertBanner: React.FC<Props> = ({ frontAlert }) => {
  const alertVersion = frontAlert?.contentUpdatedAt ?? frontAlert?.updatedAt ?? ''
  const [dismissedVersion, setDismissedVersion] = useState<string | null>(null)
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )

  if (!mounted || !frontAlert || frontAlert.isHidden) return null

  const ignored =
    dismissedVersion ?? localStorage.getItem('lastIgnoredAlertUpdatedAt')
  if (ignored === alertVersion) return null

  const closeAlert = () => {
    localStorage.setItem('lastIgnoredAlertUpdatedAt', alertVersion)
    setDismissedVersion(alertVersion)
  }

  return (
    <Chip
      onClose={closeAlert}
      color="primary"
      className="absolute top-16 sm:top-20 z-50"
    >
      <RichText data={frontAlert.body} variant="frontAlert" />
    </Chip>
  )
}
