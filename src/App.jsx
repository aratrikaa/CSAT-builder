import { useState, useRef } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('content')
  const [previewStep, setPreviewStep] = useState('initial')

  const [title, setTitle] = useState('How would you rate our service?')
  const [subtitle, setSubtitle] = useState('Your feedback helps us improve.')

  const [ratingType, setRatingType] = useState('stars')
  const [options, setOptions] = useState(['Support Quality', 'Response Time', 'Ease of Use'])
  const [newOption, setNewOption] = useState('')
  const [showComment, setShowComment] = useState(true)
  const [submitText, setSubmitText] = useState('Submit Feedback')

  const [thankMedia, setThankMedia] = useState(null)
  const [thankMediaType, setThankMediaType] = useState('')
  const [thankMediaName, setThankMediaName] = useState('')
  const [thankTitle, setThankTitle] = useState('Thank You!')
  const [thankSubtitle, setThankSubtitle] = useState('We appreciate your time and feedback.')
  const [thankBtnText, setThankBtnText] = useState('Close')

  const [bgColor, setBgColor] = useState('#ffffff')
  const [titleColor, setTitleColor] = useState('#1f2937')
  const [subtitleColor, setSubtitleColor] = useState('#4b5563')
  const [btnColor, setBtnColor] = useState('#3b82f6')
  const [btnTextColor, setBtnTextColor] = useState('#ffffff')
  const [fontSize, setFontSize] = useState('16px')
  const [fontWeight, setFontWeight] = useState('500')
  const [borderRadius, setBorderRadius] = useState('12')
  const [btnWidth, setBtnWidth] = useState('100')
  const [btnHeight, setBtnHeight] = useState('44')
  const [ratingSelectedColor, setRatingSelectedColor] = useState('#fbbf24')
  const [ratingUnselectedColor, setRatingUnselectedColor] = useState('#d1d5db')

  const [selectedRating, setSelectedRating] = useState(0)
  const [selectedOptions, setSelectedOptions] = useState([])
  const [commentText, setCommentText] = useState('')

  const fileInputRef = useRef(null)

  const handleAddOption = (e) => {
    e.preventDefault()
    if (newOption.trim()) {
      setOptions([...options, newOption.trim()])
      setNewOption('')
    }
  }

  const handleDeleteOption = (index) => {
    setOptions(options.filter((_, i) => i !== index))
  }

  const handleMediaUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setThankMediaName(file.name)
      if (file.name.endsWith('.json')) {
        setThankMediaType('lottie')
        setThankMedia(null)
      } else {
        setThankMediaType('image')
        setThankMedia(URL.createObjectURL(file))
      }
    }
  }

  const handleOptionToggle = (opt) => {
    if (selectedOptions.includes(opt)) {
      setSelectedOptions(selectedOptions.filter((o) => o !== opt))
    } else {
      setSelectedOptions([...selectedOptions, opt])
    }
  }

  const resetPreviewState = () => {
    setSelectedRating(0)
    setSelectedOptions([])
    setCommentText('')
    setPreviewStep('initial')
  }

  return (
    <div className="builder-container">
      <header className="builder-header">
        <div className="logo-section">
          <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span className="logo-text">AppVersal CSAT Builder</span>
        </div>
      </header>

      <div className="builder-workspace">
        <aside className="builder-sidebar">
          <div className="tab-buttons">
            <button
              className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
              onClick={() => setActiveTab('content')}
            >
              Content
            </button>
            <button
              className={`tab-btn ${activeTab === 'styling' ? 'active' : ''}`}
              onClick={() => setActiveTab('styling')}
            >
              Styling
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'content' && (
              <div className="settings-panel">
                <div className="settings-section">
                  <h3>Initial Feedback</h3>
                  <div className="form-group">
                    <label>Title</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Subtitle</label>
                    <input
                      type="text"
                      value={subtitle}
                      onChange={(e) => setSubtitle(e.target.value)}
                    />
                  </div>
                </div>

                <div className="settings-section">
                  <h3>Feedback Page</h3>
                  <div className="form-group">
                    <label>Rating Type</label>
                    <div className="radio-group">
                      <label className="radio-label">
                        <input
                          type="radio"
                          value="stars"
                          checked={ratingType === 'stars'}
                          onChange={() => setRatingType('stars')}
                        />
                        Stars
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          value="numbers"
                          checked={ratingType === 'numbers'}
                          onChange={() => setRatingType('numbers')}
                        />
                        Numbers (1-5)
                      </label>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Dynamic Options</label>
                    <form onSubmit={handleAddOption} className="option-input-wrapper">
                      <input
                        type="text"
                        placeholder="Add tag option..."
                        value={newOption}
                        onChange={(e) => setNewOption(e.target.value)}
                      />
                      <button type="submit" className="add-opt-btn">Add</button>
                    </form>
                    <div className="options-list">
                      {options.map((opt, index) => (
                        <div key={index} className="option-item">
                          <span>{opt}</span>
                          <button
                            type="button"
                            className="delete-opt-btn"
                            onClick={() => handleDeleteOption(index)}
                          >
                            &times;
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="form-group checkbox-group">
                    <label className="switch-label">
                      <input
                        type="checkbox"
                        checked={showComment}
                        onChange={(e) => setShowComment(e.target.checked)}
                      />
                      Show comment text area
                    </label>
                  </div>

                  <div className="form-group">
                    <label>Submit Button Text</label>
                    <input
                      type="text"
                      value={submitText}
                      onChange={(e) => setSubmitText(e.target.value)}
                    />
                  </div>
                </div>

                <div className="settings-section">
                  <h3>Thank You Page</h3>
                  <div className="form-group">
                    <label>Upload Media (PNG, JPG, JPEG, GIF, Lottie)</label>
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept=".png,.jpg,.jpeg,.gif,.json"
                      onChange={handleMediaUpload}
                      style={{ display: 'none' }}
                    />
                    <div className="file-uploader" onClick={() => fileInputRef.current.click()}>
                      <svg className="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
                      </svg>
                      <span>{thankMediaName || 'Choose file or drag here'}</span>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Title</label>
                    <input
                      type="text"
                      value={thankTitle}
                      onChange={(e) => setThankTitle(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Subtitle</label>
                    <input
                      type="text"
                      value={thankSubtitle}
                      onChange={(e) => setThankSubtitle(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Button Text</label>
                    <input
                      type="text"
                      value={thankBtnText}
                      onChange={(e) => setThankBtnText(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'styling' && (
              <div className="settings-panel">
                <div className="settings-section">
                  <h3>Colors</h3>
                  <div className="color-grid">
                    <div className="form-group color-picker-group">
                      <label>Background</label>
                      <div className="color-input-wrapper">
                        <input
                          type="color"
                          value={bgColor}
                          onChange={(e) => setBgColor(e.target.value)}
                        />
                        <input
                          type="text"
                          value={bgColor}
                          onChange={(e) => setBgColor(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-group color-picker-group">
                      <label>Title Text</label>
                      <div className="color-input-wrapper">
                        <input
                          type="color"
                          value={titleColor}
                          onChange={(e) => setTitleColor(e.target.value)}
                        />
                        <input
                          type="text"
                          value={titleColor}
                          onChange={(e) => setTitleColor(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-group color-picker-group">
                      <label>Subtitle Text</label>
                      <div className="color-input-wrapper">
                        <input
                          type="color"
                          value={subtitleColor}
                          onChange={(e) => setSubtitleColor(e.target.value)}
                        />
                        <input
                          type="text"
                          value={subtitleColor}
                          onChange={(e) => setSubtitleColor(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-group color-picker-group">
                      <label>Button Bg</label>
                      <div className="color-input-wrapper">
                        <input
                          type="color"
                          value={btnColor}
                          onChange={(e) => setBtnColor(e.target.value)}
                        />
                        <input
                          type="text"
                          value={btnColor}
                          onChange={(e) => setBtnColor(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-group color-picker-group">
                      <label>Button Text</label>
                      <div className="color-input-wrapper">
                        <input
                          type="color"
                          value={btnTextColor}
                          onChange={(e) => setBtnTextColor(e.target.value)}
                        />
                        <input
                          type="text"
                          value={btnTextColor}
                          onChange={(e) => setBtnTextColor(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-group color-picker-group">
                      <label>Rating Selected</label>
                      <div className="color-input-wrapper">
                        <input
                          type="color"
                          value={ratingSelectedColor}
                          onChange={(e) => setRatingSelectedColor(e.target.value)}
                        />
                        <input
                          type="text"
                          value={ratingSelectedColor}
                          onChange={(e) => setRatingSelectedColor(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-group color-picker-group">
                      <label>Rating Unselected</label>
                      <div className="color-input-wrapper">
                        <input
                          type="color"
                          value={ratingUnselectedColor}
                          onChange={(e) => setRatingUnselectedColor(e.target.value)}
                        />
                        <input
                          type="text"
                          value={ratingUnselectedColor}
                          onChange={(e) => setRatingUnselectedColor(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="settings-section">
                  <h3>Typography & Layout</h3>
                  <div className="form-group">
                    <label>Font Size</label>
                    <select value={fontSize} onChange={(e) => setFontSize(e.target.value)}>
                      <option value="12px">12px (Small)</option>
                      <option value="14px">14px</option>
                      <option value="16px">16px (Normal)</option>
                      <option value="18px">18px</option>
                      <option value="20px">20px (Large)</option>
                      <option value="24px">24px</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Font Weight</label>
                    <select value={fontWeight} onChange={(e) => setFontWeight(e.target.value)}>
                      <option value="300">Light</option>
                      <option value="400">Regular</option>
                      <option value="500">Medium</option>
                      <option value="600">Semi Bold</option>
                      <option value="700">Bold</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Border Radius: {borderRadius}px</label>
                    <input
                      type="range"
                      min="0"
                      max="32"
                      value={borderRadius}
                      onChange={(e) => setBorderRadius(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Button Width: {btnWidth}%</label>
                    <input
                      type="range"
                      min="40"
                      max="100"
                      value={btnWidth}
                      onChange={(e) => setBtnWidth(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Button Height: {btnHeight}px</label>
                    <input
                      type="range"
                      min="32"
                      max="60"
                      value={btnHeight}
                      onChange={(e) => setBtnHeight(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>

        <main className="preview-container">
          <div className="preview-controls">
            <button
              className={`preview-tab ${previewStep === 'initial' ? 'active' : ''}`}
              onClick={() => setPreviewStep('initial')}
            >
              Initial
            </button>
            <button
              className={`preview-tab ${previewStep === 'feedback' ? 'active' : ''}`}
              onClick={() => setPreviewStep('feedback')}
            >
              Feedback
            </button>
            <button
              className={`preview-tab ${previewStep === 'thankyou' ? 'active' : ''}`}
              onClick={() => setPreviewStep('thankyou')}
            >
              Thank You
            </button>
          </div>

          <div className="mobile-frame">
            <div className="mobile-status-bar">
              <span>9:41</span>
              <div className="mobile-status-icons">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.13 19.58 10.53 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/>
                </svg>
                <span className="battery-icon"></span>
              </div>
            </div>

            <div className="mobile-screen">
              <div
                className="csat-popup"
                style={{
                  backgroundColor: bgColor,
                  borderRadius: `${borderRadius}px`,
                  fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'
                }}
              >
                <div className="popup-close">&times;</div>

                {previewStep === 'initial' && (
                  <div className="popup-step">
                    <h2 style={{ color: titleColor, fontSize: fontSize, fontWeight: fontWeight }}>
                      {title || 'How would you rate our service?'}
                    </h2>
                    <p style={{ color: subtitleColor }}>
                      {subtitle || 'Your feedback helps us improve.'}
                    </p>
                    <div className="stars-interactive">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                          key={star}
                          className="star-svg"
                          viewBox="0 0 24 24"
                          fill={selectedRating >= star ? ratingSelectedColor : 'none'}
                          stroke={selectedRating >= star ? ratingSelectedColor : ratingUnselectedColor}
                          strokeWidth="2"
                          onClick={() => {
                            setSelectedRating(star)
                            setPreviewStep('feedback')
                          }}
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </div>
                  </div>
                )}

                {previewStep === 'feedback' && (
                  <div className="popup-step">
                    <div className="popup-back-btn" onClick={() => setPreviewStep('initial')}>
                      &larr; Back
                    </div>
                    
                    <div className="rating-display">
                      {ratingType === 'stars' ? (
                        <div className="stars-list">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <svg
                              key={star}
                              className="star-svg-small"
                              viewBox="0 0 24 24"
                              fill={selectedRating >= star ? ratingSelectedColor : 'none'}
                              stroke={selectedRating >= star ? ratingSelectedColor : ratingUnselectedColor}
                              strokeWidth="2"
                              onClick={() => setSelectedRating(star)}
                            >
                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </svg>
                          ))}
                        </div>
                      ) : (
                        <div className="numbers-list">
                          {[1, 2, 3, 4, 5].map((num) => (
                            <button
                              key={num}
                              type="button"
                              className="number-btn"
                              style={{
                                backgroundColor: selectedRating === num ? ratingSelectedColor : 'transparent',
                                borderColor: selectedRating === num ? ratingSelectedColor : ratingUnselectedColor,
                                color: selectedRating === num ? '#ffffff' : titleColor
                              }}
                              onClick={() => setSelectedRating(num)}
                            >
                              {num}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {options.length > 0 && (
                      <div className="dynamic-options-container">
                        <p className="options-title" style={{ color: subtitleColor }}>What did you like?</p>
                        <div className="options-badges">
                          {options.map((opt, i) => {
                            const isSelected = selectedOptions.includes(opt)
                            return (
                              <span
                                key={i}
                                className={`opt-badge ${isSelected ? 'selected' : ''}`}
                                style={{
                                  borderColor: isSelected ? btnColor : ratingUnselectedColor,
                                  backgroundColor: isSelected ? `${btnColor}1a` : 'transparent',
                                  color: isSelected ? btnColor : subtitleColor
                                }}
                                onClick={() => handleOptionToggle(opt)}
                              >
                                {opt}
                              </span>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {showComment && (
                      <div className="comment-box">
                        <textarea
                          placeholder="Tell us more about your experience..."
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          style={{ borderRadius: `${Math.min(parseInt(borderRadius) || 0, 8)}px` }}
                        />
                      </div>
                    )}

                    <button
                      type="button"
                      className="popup-submit-btn"
                      style={{
                        backgroundColor: btnColor,
                        color: btnTextColor,
                        borderRadius: `${borderRadius}px`,
                        width: `${btnWidth}%`,
                        height: `${btnHeight}px`
                      }}
                      onClick={() => setPreviewStep('thankyou')}
                    >
                      {submitText || 'Submit Feedback'}
                    </button>
                  </div>
                )}

                {previewStep === 'thankyou' && (
                  <div className="popup-step popup-thankyou">
                    {thankMediaType === 'image' && thankMedia && (
                      <div className="thankyou-media">
                        <img src={thankMedia} alt="Thank you illustration" />
                      </div>
                    )}
                    {thankMediaType === 'lottie' && (
                      <div className="thankyou-media lottie-placeholder">
                        <svg viewBox="0 0 24 24" fill="none" stroke={btnColor} strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <path d="m9 12 2 2 4-4"/>
                        </svg>
                        <span style={{ color: subtitleColor, fontSize: '12px' }}>{thankMediaName}</span>
                      </div>
                    )}
                    <h2 style={{ color: titleColor, fontSize: fontSize, fontWeight: fontWeight }}>
                      {thankTitle || 'Thank You!'}
                    </h2>
                    <p style={{ color: subtitleColor }}>
                      {thankSubtitle || 'We appreciate your time and feedback.'}
                    </p>
                    <button
                      type="button"
                      className="popup-submit-btn"
                      style={{
                        backgroundColor: btnColor,
                        color: btnTextColor,
                        borderRadius: `${borderRadius}px`,
                        width: `${btnWidth}%`,
                        height: `${btnHeight}px`
                      }}
                      onClick={resetPreviewState}
                    >
                      {thankBtnText || 'Close'}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="mobile-home-indicator"></div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
