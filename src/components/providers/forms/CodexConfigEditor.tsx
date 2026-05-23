import React from "react";
import { CodexAuthSection, CodexConfigSection } from "./CodexConfigSections";

interface CodexConfigEditorProps {
  authValue: string;

  configValue: string;

  onAuthChange: (value: string) => void;

  onConfigChange: (value: string) => void;

  onAuthBlur?: () => void;

  useCommonConfig: boolean;

  onCommonConfigToggle: (checked: boolean) => void;

  commonConfigSnippet: string;

  onCommonConfigSnippetChange: (value: string) => boolean;

  onCommonConfigErrorClear: () => void;

  commonConfigError: string;

  authError: string;

  configError: string; // config.toml 错误提示

  onExtract?: () => void;

  isExtracting?: boolean;

  simplified?: boolean;

  onResetConfig?: () => void;
}

const CodexConfigEditor: React.FC<CodexConfigEditorProps> = ({
  authValue,
  configValue,
  onAuthChange,
  onConfigChange,
  onAuthBlur,
  useCommonConfig,
  onCommonConfigToggle,
  commonConfigSnippet,
  onCommonConfigSnippetChange,
  onCommonConfigErrorClear,
  commonConfigError,
  authError,
  configError,
  onExtract,
  isExtracting,
  simplified = false,
  onResetConfig,
}) => {
  void useCommonConfig;
  void onCommonConfigToggle;
  void commonConfigSnippet;
  void onCommonConfigSnippetChange;
  void onCommonConfigErrorClear;
  void onExtract;
  void isExtracting;

  return (
    <div className="space-y-6">
      {/* Auth JSON Section */}
      <CodexAuthSection
        value={authValue}
        onChange={onAuthChange}
        onBlur={onAuthBlur}
        error={authError}
        simplified={simplified}
      />

      {/* Config TOML Section */}
      <CodexConfigSection
        value={configValue}
        onChange={onConfigChange}
        commonConfigError={commonConfigError}
        configError={configError}
        simplified={simplified}
        onResetConfig={onResetConfig}
      />
    </div>
  );
};

export default CodexConfigEditor;
