import { Sun, Moon, Download, ChevronDown, Menu, Shield, Eye } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { exportCSV, exportJSON } from '../../utils/exportUtils';
import './Header.css';

export default function Header({ onMenuClick }) {
  const { theme, toggleTheme, role, setRole, transactions } = useAppStore();
  const [exportOpen, setExportOpen] = useState(false);
  const exportRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (exportRef.current && !exportRef.current.contains(e.target)) setExportOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="app-header">
      <div className="header-left">
        <button className="btn btn-ghost btn-icon hamburger-btn" onClick={onMenuClick}>
          <Menu size={20} />
        </button>
      </div>

      <div className="header-right">
        {/* Role Switcher */}
        <div className="role-switcher">
          <span className="role-label">
            {role === 'admin' ? <Shield size={14} /> : <Eye size={14} />}
            Role:
          </span>
          <select
            className="role-select"
            value={role}
            onChange={e => setRole(e.target.value)}
            id="role-selector"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
          <ChevronDown size={14} className="role-chevron" />
        </div>

        {/* Export */}
        <div className="export-wrapper" ref={exportRef}>
          <button
            className="btn btn-ghost btn-sm export-btn"
            onClick={() => setExportOpen(o => !o)}
            id="export-button"
          >
            <Download size={16} /> Export
          </button>
          {exportOpen && (
            <div className="export-dropdown" id="export-dropdown">
              <button onClick={() => { exportCSV(transactions); setExportOpen(false); }}>
                📄 Export CSV
              </button>
              <button onClick={() => { exportJSON(transactions); setExportOpen(false); }}>
                📋 Export JSON
              </button>
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          className="btn btn-ghost btn-icon theme-toggle"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          id="theme-toggle"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
