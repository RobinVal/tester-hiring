"use client";

import { SettingsListCard } from "@/features/settings/components/SettingsListCard";
import { SettingsListItem } from "@/features/settings/components/SettingsListItem";
import { DeleteAccountSection } from "../DeleteAccountSection";

export const AccountPageContent = () => {
    return (
        <div className="space-y-8" data-testid="account-page-container">
            <h1 className="text-2xl font-semibold text-gray-900" data-testid="account-heading">
                Account
            </h1>

            <SettingsListCard aria-label="Account settings" data-testid="account-settings-card">
                <SettingsListItem
                    label="Change password"
                    valuePreview="••••••••"
                    href="/settings/account/change-password"
                    data-testid="change-password-link"
                />
            </SettingsListCard>
            <DeleteAccountSection />
        </div>
    );
};